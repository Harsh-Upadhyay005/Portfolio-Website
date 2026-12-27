"use client";

import { playPopupSound } from "@/lib/themeSound";

import { useEffect, useState } from "react";

export function notifyToast(message: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<string>("portfolio-toast", { detail: message }));
}

export default function ToastOutput() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timer: number | undefined;
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail ?? "";
      if (detail) playPopupSound();
      setMessage(detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 2500);
    };
    window.addEventListener("portfolio-toast", onToast);
    return () => {
      window.removeEventListener("portfolio-toast", onToast);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <output role="status" className="status-toast">
      {message}
    </output>
  );
}
