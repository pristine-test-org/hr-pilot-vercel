export const dynamic = "force-dynamic";

export default function SoakRefreshAuditPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Rotation Audit</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Verification log confirming refreshed session cookies remain valid across parallel pages.
        </p>
      </header>
      <div className="rounded-lg border bg-card p-6">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase text-muted-foreground">Current Generation</dt>
            <dd className="mt-1 text-xl font-semibold text-foreground">Generation 2</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-muted-foreground">Replay Guard</dt>
            <dd className="mt-1 text-xl font-semibold text-foreground">Enforced</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-muted-foreground">Auth State</dt>
            <dd className="mt-1 text-xl font-semibold text-foreground">Verified</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
