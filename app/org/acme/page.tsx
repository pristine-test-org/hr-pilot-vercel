import Link from "next/link";

const WORKSPACE_METRICS = [
  { label: "Active team members", value: "64", detail: "Across 5 departments" },
  { label: "Open leave requests", value: "3", detail: "Average approval in 4 hours" },
  { label: "Payroll status", value: "Scheduled", detail: "Next run on the 28th" },
];

export default function OrgAcmeWorkspacePage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Organization Workspace
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Acme People Operations
          </h1>
          <p className="text-sm text-muted-foreground">
            Canonical workspace URL for Acme HR settings, team overview, and payroll schedules.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
        >
          Back to home
        </Link>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {WORKSPACE_METRICS.map((metric) => (
          <div key={metric.label} className="rounded-2xl border bg-card p-6 shadow-sm">
            <div className="text-xs font-medium text-muted-foreground">{metric.label}</div>
            <div className="mt-2 text-2xl font-semibold text-foreground">{metric.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{metric.detail}</div>
          </div>
        ))}
      </section>
    </main>
  );
}
