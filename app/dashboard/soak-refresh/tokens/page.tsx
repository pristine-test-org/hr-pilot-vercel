export const dynamic = "force-dynamic";

export default function SoakRefreshTokensPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Active Tokens</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Rotated session credentials scoped strictly to this preview origin.
        </p>
      </header>
      <div className="rounded-lg border bg-card p-6 text-sm text-foreground">
        <p className="font-medium">Refresh cookie family healthy</p>
        <p className="mt-1 text-muted-foreground">
          Subsequent pages reuse the rotated generation rather than overwriting it with the login snapshot.
        </p>
      </div>
    </div>
  );
}
