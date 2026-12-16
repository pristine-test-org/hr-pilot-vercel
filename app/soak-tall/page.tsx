"use client";

import { useEffect, useRef } from "react";

const PANELS = [
  { id: "p1", title: "Q1 Compensation Distribution", seed: 101 },
  { id: "p2", title: "Q2 Headcount Velocity", seed: 202 },
  { id: "p3", title: "Q3 Leave Utilization Heatmap", seed: 303 },
  { id: "p4", title: "Q4 Expense Category Matrix", seed: 404 },
  { id: "p5", title: "Engineering Tenure Spectrum", seed: 505 },
  { id: "p6", title: "Onboarding Completion Cohort", seed: 606 },
  { id: "p7", title: "Regional Benefits Coverage", seed: 707 },
  { id: "p8", title: "Annual Retention Forecast", seed: 808 },
];

function HighEntropyCanvas({ seed, title }: { seed: number; title: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const img = ctx.createImageData(width, height);
    const data = img.data;
    let s = (seed * 2654435761) >>> 0;
    for (let i = 0; i < data.length; i += 4) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const r = (s >>> 24) & 0xff;
      const g = (s >>> 16) & 0xff;
      const b = (s >>> 8) & 0xff;
      data[i] = 40 + (r % 180);
      data[i + 1] = 60 + (g % 160);
      data[i + 2] = 90 + (b % 150);
      data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, [seed]);

  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Full-resolution visual density panel for multi-megabyte capture streaming verification.
      </p>
      <canvas
        ref={ref}
        width={1200}
        height={1200}
        className="mt-4 h-auto w-full rounded-xl border"
        aria-label={title}
      />
    </section>
  );
}

export default function SoakTallCapturePage() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 px-6 py-12">
      <header className="space-y-2 border-b pb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          People Analytics Archive
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Annual HR Telemetry Gallery
        </h1>
        <p className="text-base text-muted-foreground">
          Long-form high-density report covering all eight quarterly workforce telemetry panels.
        </p>
      </header>
      <div className="space-y-12">
        {PANELS.map((panel) => (
          <HighEntropyCanvas key={panel.id} seed={panel.seed} title={panel.title} />
        ))}
      </div>
    </main>
  );
}
