"use client";

import { useEffect, useState } from "react";

const QUARTERS = [
  { label: "Q1", headcount: 142, attrition: "2.1%" },
  { label: "Q2", headcount: 158, attrition: "1.8%" },
  { label: "Q3", headcount: 171, attrition: "1.6%" },
  { label: "Q4", headcount: 186, attrition: "1.4%" },
];

export default function SoakInteractivePage() {
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<"summary" | "breakdown">("summary");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-12">
      <header className="space-y-2 border-b pb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Workforce Analytics
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Quarterly Headcount Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Inspect headcount growth across the year or open the full interactive chart preview.
        </p>
      </header>

      <div role="tablist" aria-label="Headcount views" className="inline-flex rounded-lg border bg-muted/40 p-1">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "summary"}
          onClick={() => setTab("summary")}
          className={`rounded-md px-4 py-2 text-sm font-medium transition ${
            tab === "summary" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          Summary
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "breakdown"}
          onClick={() => setTab("breakdown")}
          className={`rounded-md px-4 py-2 text-sm font-medium transition ${
            tab === "breakdown" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          Breakdown
        </button>
      </div>

      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {tab === "summary" ? "Annual Growth Trend" : "Quarterly Attrition Breakdown"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {tab === "summary"
                ? "Steady 31% year-over-year headcount growth across engineering and operations."
                : "Voluntary attrition decreased every quarter from 2.1% to 1.4%."}
            </p>
          </div>
          {/* Hidden duplicate selector to exercise hidden-selector fallthrough */}
          <button type="button" className="hidden chart-preview-trigger" aria-hidden="true">
            Preview full chart
          </button>
          {hydrated && (
            <button
              type="button"
              data-testid="preview-full-chart"
              aria-label="Click to preview full chart"
              onClick={() => setModalOpen(true)}
              className="chart-preview-trigger inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"
            >
              Preview full chart
            </button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {QUARTERS.map((q) => (
            <div key={q.label} className="rounded-xl border bg-muted/20 p-4">
              <div className="text-xs font-medium text-muted-foreground">{q.label}</div>
              <div className="mt-1 text-2xl font-semibold text-foreground">
                {tab === "summary" ? q.headcount : q.attrition}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {tab === "summary" ? "Active people" : "Quarterly attrition"}
              </div>
            </div>
          ))}
        </div>
      </section>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-chart-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-2xl rounded-2xl border bg-background p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b pb-4">
              <div>
                <h2 id="full-chart-title" className="text-xl font-semibold text-foreground">
                  Full Quarterly Headcount Chart
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Detailed view of quarterly headcount and retention milestones.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close chart preview"
                onClick={() => setModalOpen(false)}
                className="rounded-md border px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                Close
              </button>
            </div>
            <div className="mt-6 space-y-3">
              {QUARTERS.map((q) => (
                <div key={q.label} className="flex items-center gap-4">
                  <span className="w-10 text-sm font-medium text-muted-foreground">{q.label}</span>
                  <div className="h-6 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${Math.round((q.headcount / 200) * 100)}%` }}
                    />
                  </div>
                  <span className="w-20 text-right text-sm font-semibold text-foreground">
                    {q.headcount} staff
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
