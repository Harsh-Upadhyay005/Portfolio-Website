"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, MessageCircle } from "lucide-react";

type Discussion = {
  likes: number;
  liked: boolean;
  comments: { id: number; name: string; message: string; created: number; mine: number }[];
};

export default function PostDiscussion({ slug }: { slug: string }) {
  const url = "/api/discussion?post=" + encodeURIComponent(slug);
  const pendingKey = "blog:pending-like:" + slug;
  const unsaved = useRef<boolean | undefined>(undefined);
  const [pending, setPending] = useState<boolean>();
  const [temporary, setTemporary] = useState(false);
  const [data, setData] = useState<Discussion>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      let desired = unsaved.current;
      try {
        const saved = localStorage.getItem(pendingKey);
        if (desired === undefined && saved !== null) desired = saved === "true";
      } catch { /* Browser storage may be blocked. */ }
      try {
        const response = await fetch(url, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
          ...(desired === undefined ? {} : {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "like", liked: desired }),
          }),
        });
        if (!response.ok) throw new Error();
        const result = await response.json();
        if (controller.signal.aborted) return;
        setData(result);
        unsaved.current = undefined;
        setPending(undefined);
        setTemporary(false);
        if (desired !== undefined) {
          try { localStorage.removeItem(pendingKey); } catch { /* Storage blocked. */ }
        }
      } catch {
        if (controller.signal.aborted) return;
        setPending(desired);
        setError("Discussion unavailable.");
      }
    }
    void load();
    return () => controller.abort();
  }, [url, retry, pendingKey]);

  function saveLocally(liked: boolean) {
    unsaved.current = liked;
    setPending(liked);
    try {
      localStorage.setItem(pendingKey, String(liked));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
    setError("Discussion unavailable.");
  }

  async function update(action: string, values: Record<string, unknown>) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...values }),
        signal: AbortSignal.timeout(8000),
      });
      if (response.status >= 500) throw new Error();
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Couldn't save. Please try again.");
        return;
      }
      setData(result);
      if (action === "comment") setMessage("");
    } catch {
      if (action === "like") saveLocally(Boolean(values.liked));
      else setError("Couldn't save. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const liked = pending ?? data?.liked ?? false;
  const offline = !data || pending !== undefined;
  const field = "w-full rounded-xl border border-current/25 px-3 py-2 bg-transparent focus:outline-offset-2";
  return (
    <section aria-label="Reader discussion" className="mt-10 border-t border-current/20 pt-6 text-sm font-sans">
      <div className="flex items-center gap-5 font-semibold">
        <button type="button" aria-pressed={liked} disabled={(offline && !error) || busy}
          onClick={() => offline ? saveLocally(!liked) : update("like", { liked: !liked })}
          className="inline-flex items-center gap-2 border border-current/25 rounded-full px-4 py-2 cursor-pointer aria-pressed:text-rose-700 dark:aria-pressed:text-rose-300 disabled:opacity-60">
          <Heart size={17} fill={liked ? "currentColor" : "none"} />
          {liked ? "Liked" : "Like"} {!offline && data?.likes}
        </button>
        <h2 className="flex items-center gap-2"><MessageCircle size={17} /> Comments {data?.comments.length}</h2>
      </div>
      {error && <p role="alert" className="mt-4">{error} {offline && (temporary
        ? "Likes last only until you leave this page. "
        : "Likes are saved in this browser until the discussion reconnects. ")} {offline &&
        <button className="underline" onClick={() => { setError(""); setRetry(n => n + 1); }}>Retry</button>}</p>}
      <form className="my-5 space-y-3" onSubmit={event => {
        event.preventDefault();
        if (busy || offline || !message.trim()) return;
        const name = new FormData(event.currentTarget).get("name");
        void update("comment", { name, message });
      }}>
        <input className={field} aria-label="Name (optional)" name="name" maxLength={40} placeholder="Name (optional)" />
        <textarea className={field} aria-label="Comment" rows={3} maxLength={1000} required
          value={message} onChange={event => setMessage(event.target.value)} placeholder="What do you think?" />
        <div className="flex items-center justify-between gap-3">
          <small>Comments are public.</small>
          <button disabled={busy || offline || !message.trim()} className="rounded-full bg-[var(--ink)] text-[var(--bg)] px-4 py-2 font-bold cursor-pointer disabled:opacity-50">Post comment</button>
        </div>
      </form>
      <div aria-live="polite">
        {data?.comments.map(comment => (
          <article key={comment.id} className="border-t border-current/15 py-4 wrap-anywhere">
            <div className="flex items-center gap-2 flex-wrap">
              <strong>{comment.name}</strong>
              <small>{new Date(comment.created).toLocaleString()}</small>
              {!!comment.mine && <button disabled={busy || offline} className="ml-auto underline cursor-pointer"
                onClick={() => update("delete", { id: comment.id })}>Delete</button>}
            </div>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed">{comment.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
