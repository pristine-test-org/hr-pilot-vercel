import { redirect } from "next/navigation";

export default function LegacyAcmeWorkspaceRedirect() {
  redirect("/org/acme");
}
