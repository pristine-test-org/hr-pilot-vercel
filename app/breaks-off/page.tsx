"use client";

import { useState } from "react";

/** Staging fixture (REN-5031): the first button works, the second freezes the tab, so a journey breaks off partway. */
export default function FreezeAfterOneStep() {
  const [open, setOpen] = useState(false);
  function book() {
    setTimeout(() => {
      for (;;);
    }, 400);
  }
  return (
    <main style={{ maxWidth: 480, margin: "64px auto", padding: 24, display: "grid", gap: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 600 }}>Book a day off</h1>
      <p>You have 12 days left this year.</p>
      {open ? (
        <>
          <p>Friday 8 January is free.</p>
          <button type="button" onClick={book} style={{ padding: 12, background: "#1d4ed8", color: "#fff", borderRadius: 8 }}>
            Book Friday 8 January
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setOpen(true)} style={{ padding: 12, background: "#1d4ed8", color: "#fff", borderRadius: 8 }}>
          Choose a day
        </button>
      )}
    </main>
  );
}
