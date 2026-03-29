"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  function dismiss(choice: "accepted" | "declined") {
    localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="glass-card p-4 max-w-md w-full pointer-events-auto flex flex-col gap-3 shadow-xl">
        <p className="text-xs text-gray-300 leading-relaxed">
          We use essential cookies for authentication only — no tracking or analytics.{" "}
          <Link href="/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
        </p>
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => dismiss("declined")}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs font-semibold hover:bg-white/10 transition-colors"
          >
            Decline
          </button>
          <button
            onClick={() => dismiss("accepted")}
            className="px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/40 text-primary text-xs font-semibold hover:bg-primary/30 transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
