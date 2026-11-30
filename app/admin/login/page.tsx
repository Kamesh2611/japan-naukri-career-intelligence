import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { SiteHeader } from "../../components/site-header";
import { getCurrentAdmin } from "../../../lib/admin-auth";
import { getAdminEmails, getSupabaseConfig } from "../../../lib/supabase/config";
import { AdminLoginForm } from "./login-form";

export const instant = false;

export default async function AdminLoginPage() {
  await connection();
  const configured = Boolean(getSupabaseConfig() && getAdminEmails().size > 0);
  if (configured && await getCurrentAdmin()) redirect("/admin");

  return (
    <main className="portal admin-page">
      <SiteHeader />
      <section aria-labelledby="admin-login-title" className="admin-content">
        <p className="eyebrow">Internal workspace</p>
        <h1 id="admin-login-title">Admin sign in</h1>
        <p className="admin-intro">
          Sign in with an authorized team account to review vacancy details and
          check trend data before it is shared with students.
        </p>
        <AdminLoginForm configured={configured} />
        <p className="admin-auth-help">
          Admin accounts are created by the project owner. There is no public
          sign-up. <Link href="/">Return to student exploration</Link>
        </p>
      </section>
    </main>
  );
}
