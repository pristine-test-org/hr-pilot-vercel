export const dynamic = "force-dynamic";

export default function SoakRefreshSessionsPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Browser Sessions</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Authenticated workspace view confirming multi-tab reads preserve rotated session state.
        </p>
      </header>
      <div className="rounded-lg border bg-card p-6 text-sm text-foreground">
        <p className="font-medium">Context cookie jar synchronized</p>
        <p className="mt-1 text-muted-foreground">
          All static tabs in the batch read with the rotated token without tripping the replay wall.
        </p>
      </div>
    </div>
  );
}
