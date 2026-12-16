import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';

export default async function SoakSigninView04() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">People Ops Summary 04</h1>
        <p className="mt-1 text-muted-foreground">Authenticated overview for {user.name} ({user.role}).</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">Team section</p>
          <p className="mt-2 text-lg font-semibold">Cohort 04</p>
        </div>
        <div className="rounded-lg border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">Active cycle</p>
          <p className="mt-2 text-lg font-semibold">Q4 Review</p>
        </div>
        <div className="rounded-lg border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">Status</p>
          <p className="mt-2 text-lg font-semibold">On track</p>
        </div>
      </div>
    </div>
  );
}
