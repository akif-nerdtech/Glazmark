"use client";

import { useEffect } from "react";

// Most errors here come from a tab opened before a new deploy asking for old files:
// a hard reload fetches the current build. Reload once per tab session to avoid loops.
export default function Error({ error }: { error: unknown }) {
  useEffect(() => {
    console.error(error);
    if (!sessionStorage.getItem("gm-reloaded")) {
      sessionStorage.setItem("gm-reloaded", "1");
      window.location.reload();
    }
  }, [error]);

  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold text-navy-primary">This page didn&apos;t load</h1>
      <p className="text-slate-600">Please try again. If it keeps happening, call or WhatsApp us.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="press inline-flex h-11 items-center rounded-lg bg-navy-primary px-5 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </main>
  );
}
