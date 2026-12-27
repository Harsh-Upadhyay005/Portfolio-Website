"use client";

import { useEffect, useState } from "react";
import { Heart, MessageCircle } from "lucide-react";

type Discussion = {
  likes: number;
  liked: boolean;
  comments: { id: number; name: string; message: string; created: number; mine: number }[];
};

export default function PostDiscussion({ slug }: { slug: string }) {
  const url = "/api/discussion?post=" + encodeURIComponent(slug);
  const [data, setData] = useState<Discussion>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setError("Couldn't load the discussion.");
      });
    return () => controller.abort();
  }, [url, retry]);

  async function update(action: string, values: Record<string, unknown>) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...values }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Couldn't save. Please try again.");
        return;
      }
      setData(result);
      if (action === "comment") setMessage("");
    } catch {
      setError("Couldn't save. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const field = "w-full rounded-xl border border-current/25 px-3 py-2 bg-transparent focus:outline-offset-2";
  return (
    <section aria-label="Reader discussion" className="mt-10 border-t border-current/20 pt-6 text-sm font-sans">
      <div className="flex items-center gap-5 font-semibold">
        <button type="button" aria-pressed={data?.liked ?? false} disabled={!data || busy}
          onClick={() => update("like", { liked: !data?.liked })}
          className="inline-flex items-center gap-2 border border-current/25 rounded-full px-4 py-2 cursor-pointer aria-pressed:text-rose-700 dark:aria-pressed:text-rose-300 disabled:opacity-60">
          <Heart size={17} fill={data?.liked ? "currentColor" : "none"} />
          {data?.liked ? "Liked" : "Like"} {data?.likes}
        </button>
        <h2 className="flex items-center gap-2"><MessageCircle size={17} /> Comments {data?.comments.length}</h2>
      </div>
      {error && <p role="alert" className="mt-4">{error} {!data &&
        <button className="underline" onClick={() => { setError(""); setRetry(n => n + 1); }}>Retry</button>}</p>}
      <form className="my-5 space-y-3" onSubmit={event => {
        event.preventDefault();
        if (busy || !data || !message.trim()) return;
        const name = new FormData(event.currentTarget).get("name");
        void update("comment", { name, message });
      }}>
        <input className={field} aria-label="Name (optional)" name="name" maxLength={40} placeholder="Name (optional)" />
        <textarea className={field} aria-label="Comment" rows={3} maxLength={1000} required
          value={message} onChange={event => setMessage(event.target.value)} placeholder="What do you think?" />
        <div className="flex items-center justify-between gap-3">
          <small>Comments are public.</small>
          <button disabled={busy || !data || !message.trim()} className="rounded-full bg-[var(--ink)] text-[var(--bg)] px-4 py-2 font-bold cursor-pointer disabled:opacity-50">Post comment</button>
        </div>
      </form>
      <div aria-live="polite">
        {data?.comments.map(comment => (
          <article key={comment.id} className="border-t border-current/15 py-4 wrap-anywhere">
            <div className="flex items-center gap-2 flex-wrap">
              <strong>{comment.name}</strong>
              <small>{new Date(comment.created).toLocaleString()}</small>
              {!!comment.mine && <button disabled={busy} className="ml-auto underline cursor-pointer"
                onClick={() => update("delete", { id: comment.id })}>Delete</button>}
            </div>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed">{comment.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
