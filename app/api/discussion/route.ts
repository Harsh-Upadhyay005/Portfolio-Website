import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { NextRequest, NextResponse } from "next/server";
import { blogPosts } from "@/lib/blog-data";

export const runtime = "nodejs";

function error(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

async function discussion(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("post");
  if (!slug || !blogPosts.some(post => post.slug === slug)) return error("Unknown post", 404);
  const reader = request.cookies.get("journal-reader")?.value || crypto.randomUUID();
  let body;
  if (request.method === "POST") {
    if (request.headers.get("content-type") !== "application/json") return error("Expected JSON");
    if (Number(request.headers.get("content-length")) > 8192) return error("Message too large", 413);
    body = await request.json().catch(() => null);
    if (!body || !["like", "comment", "delete"].includes(body.action)) return error("Invalid action");
  }

  mkdirSync(".data", { recursive: true });
  const db = new DatabaseSync(".data/discussion.sqlite");
  try {
    db.exec(`
      PRAGMA busy_timeout = 2000;
      CREATE TABLE IF NOT EXISTS likes (
        post TEXT, reader TEXT, PRIMARY KEY(post, reader)
      );
      CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT, post TEXT, reader TEXT,
        name TEXT, message TEXT, created INTEGER
      );
      CREATE INDEX IF NOT EXISTS comments_by_post ON comments(post, id);
    `);
    if (body?.action === "like") {
      if (typeof body.liked !== "boolean") return error("Choose like or unlike");
      db.prepare(body.liked
        ? "INSERT OR IGNORE INTO likes VALUES (?, ?)"
        : "DELETE FROM likes WHERE post = ? AND reader = ?"
      ).run(slug, reader);
    } else if (body?.action === "comment") {
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const message = typeof body.message === "string" ? body.message.trim() : "";
      if (name.length > 40 || !message || message.length > 1000) return error("Check your name and comment length.");
      const now = Date.now();
      if (db.prepare("SELECT 1 FROM comments WHERE post = ? AND reader = ? AND created > ?")
        .get(slug, reader, now - 5000)) return error("Wait a few seconds before commenting again.", 429);
      db.prepare("INSERT INTO comments (post, reader, name, message, created) VALUES (?, ?, ?, ?, ?)")
        .run(slug, reader, name || "Anonymous", message, now);
    } else if (body?.action === "delete") {
      if (!Number.isSafeInteger(body.id)) return error("Invalid comment");
      db.prepare("DELETE FROM comments WHERE post = ? AND reader = ? AND id = ?")
        .run(slug, reader, body.id);
    }

    const likes = db.prepare("SELECT count(*) AS total, max(reader = ?) AS mine FROM likes WHERE post = ?")
      .get(reader, slug);
    const comments = db.prepare(`SELECT id, name, message, created, reader = ? AS mine
      FROM comments WHERE post = ? ORDER BY id DESC LIMIT 100`).all(reader, slug);
    const response = NextResponse.json({
      likes: likes?.total, liked: Boolean(likes?.mine), comments,
    }, { headers: { "Cache-Control": "private, no-store" } });
    if (!request.cookies.has("journal-reader")) {
      response.cookies.set("journal-reader", reader, {
        httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:",
        path: "/api/discussion", maxAge: 31536000,
      });
    }
    return response;
  } finally {
    db.close();
  }
}

export { discussion as GET, discussion as POST };
