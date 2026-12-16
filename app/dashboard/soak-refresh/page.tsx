import Link from "next/link";
import { RefreshToggle } from "./refresh-toggle";

export const dynamic = "force-dynamic";

export default function SoakRefreshOverviewPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Session Security Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Protected workspace overview verifying rotating refresh cookies across authenticated navigations.
        </p>
      </header>
      <RefreshToggle />
      <nav aria-label="Session security sections" className="grid gap-4 md:grid-cols-3">
        <Link href="/dashboard/soak-refresh/audit" className="rounded-lg border bg-card p-5 hover:border-primary">
          <h2 className="font-semibold text-foreground">Rotation Audit</h2>
          <p className="mt-1 text-sm text-muted-foreground">Recent refresh events and generation transitions.</p>
        </Link>
        <Link href="/dashboard/soak-refresh/tokens" className="rounded-lg border bg-card p-5 hover:border-primary">
          <h2 className="font-semibold text-foreground">Active Tokens</h2>
          <p className="mt-1 text-sm text-muted-foreground">Current refresh token families and lifetimes.</p>
        </Link>
        <Link href="/dashboard/soak-refresh/sessions" className="rounded-lg border bg-card p-5 hover:border-primary">
          <h2 className="font-semibold text-foreground">Browser Sessions</h2>
          <p className="mt-1 text-sm text-muted-foreground">Signed-in devices and concurrent tab state.</p>
        </Link>
      </nav>
    </div>
  );
}
