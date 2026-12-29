import { createHash, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { blogPosts } from "@/lib/blog-data";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

function error(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

async function discussion(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("post");
  if (!slug || !blogPosts.some(post => post.slug === slug)) return error("Unknown post", 404);
  const cookie = request.cookies.get("journal-reader")?.value;
  const reader = cookie || randomUUID();
  const params: Record<string, unknown> = {
    p_post: slug,
    p_reader: createHash("sha256").update(reader).digest("hex"),
    p_action: "read",
  };

  if (request.method === "POST") {
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return error("Expected JSON");
    if (Number(request.headers.get("content-length")) > 8192) return error("Message too large", 413);
    const body = await request.json().catch(() => null);
    if (!body || !["like", "comment", "delete"].includes(body.action)) return error("Invalid action");
    params.p_action = body.action;
    if (body.action === "like") {
      if (typeof body.liked !== "boolean") return error("Choose like or unlike");
      params.p_liked = body.liked;
    } else if (body.action === "comment") {
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const message = typeof body.message === "string" ? body.message.trim() : "";
      if (name.length > 40 || !message || message.length > 1000) return error("Check your name and comment length.");
      params.p_name = name;
      params.p_message = message;
    } else {
      if (!Number.isSafeInteger(body.id) || body.id < 1) return error("Invalid comment");
      params.p_id = body.id;
    }
  }

  if (!supabase) return error("Discussion is not configured.", 503);
  const { data, error: failure } = await supabase.rpc("blog_discussion", params)
    .abortSignal(AbortSignal.timeout(6500));
  if (failure?.code === "PT429") return error("Wait a few seconds before commenting again.", 429);
  if (failure || !data) {
    console.error("Supabase discussion request failed", failure?.code || "connection error");
    return error("Discussion temporarily unavailable.", 503);
  }

  const response = NextResponse.json(data, { headers: { "Cache-Control": "private, no-store" } });
  if (!cookie) {
    response.cookies.set("journal-reader", reader, {
      httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:",
      path: "/api/discussion", maxAge: 31536000,
    });
  }
  return response;
}

export { discussion as GET, discussion as POST };
