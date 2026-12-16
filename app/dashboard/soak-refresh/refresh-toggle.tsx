"use client";

import { useState } from "react";

export function RefreshToggle() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="rounded-lg border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Token Rotation Status</h2>
          <p className="text-sm text-muted-foreground">
            Active session refresh cookies rotate on navigation and reject consumed login-time tokens.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {expanded ? "Hide rotation policy" : "Show rotation policy"}
        </button>
      </div>
      {expanded && (
        <div className="mt-4 rounded-md border bg-muted/40 p-4 text-sm text-foreground">
          <p className="font-medium">Strict single-use generation check enabled</p>
          <p className="mt-1 text-muted-foreground">
            Requests carrying a consumed login generation after rotation are redirected back to sign-in.
          </p>
        </div>
      )}
    </section>
  );
}
