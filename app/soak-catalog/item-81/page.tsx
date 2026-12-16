import Link from "next/link";

export default function SoakCatalogItem81() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <header className="space-y-2 border-b pb-4">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          HR Handbook · Engineering
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Policy Guide 81
        </h1>
        <p className="text-sm text-muted-foreground">
          Standard engineering leave, reimbursement, and onboarding guidance for section 81 of 88.
        </p>
      </header>
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <h2 className="text-base font-semibold text-foreground">Key takeaways</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Managers review requests within two business days and keep team coverage visible in HR Pilot.
        </p>
        <div className="mt-4">
          <Link href="/" className="text-sm font-medium text-primary hover:underline">
            Return to HR Pilot home
          </Link>
        </div>
      </section>
    </main>
  );
}
