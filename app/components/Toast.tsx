"use client";

import { useEffect } from "react";

export type ToastMessage = { id: number; ok: boolean; title: string; body: string };

/** One message at the bottom of the screen. Success leaves by itself; errors stay until closed. */
export function Toast({ toast, onClose }: { toast: ToastMessage | null; onClose: () => void }) {
  useEffect(() => {
    if (!toast?.ok) return;
    const timer = setTimeout(onClose, 6000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
      {toast ? (
        <div
          key={toast.id}
          className="toast pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-2xl shadow-black/60"
        >
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
              toast.ok ? "bg-success/15 text-success" : "bg-primary/15 text-primary-text"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={toast.ok ? "M5 12.5l4.5 4.5L19 7.5" : "M12 7v6M12 17v.01"} />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{toast.title}</p>
            <p className="mt-0.5 text-sm break-words text-dim">{toast.body}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message"
            className="-m-1 grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg text-dim transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  );
}
