import { redirect } from "next/navigation";
import { connection } from "next/server";
import { signOutAdmin } from "./login/actions";
import { getCurrentAdmin } from "../../lib/admin-auth";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <main className="portal admin-page">
      <section aria-labelledby="admin-title" className="admin-content">
        <p className="eyebrow">Internal workspace</p>
        <h1 id="admin-title">Listing and trend review</h1>
        <p className="admin-intro">
          Signed in as {admin.email}. Check vacancy details against their
          original sources and validate trend figures against official sources
          before students rely on them.
        </p>

        <div className="admin-review-grid">
          <article className="admin-review-card">
            <p className="admin-review-state">Review queue not connected</p>
            <h2>Vacancy details</h2>
            <p>Review each listing&apos;s title, employer, location, pay, source and update date.</p>
            <ul>
              <li>Compare details with the original vacancy.</li>
              <li>Flag expired, incomplete or inconsistent listings.</li>
              <li>Only verified records should be published to students.</li>
            </ul>
          </article>
          <article className="admin-review-card">
            <p className="admin-review-state">Official trend data not connected</p>
            <h2>Current trends</h2>
            <p>Check that statistics match an official source and the correct reporting period.</p>
            <ul>
              <li>Confirm occupation, location, units and reference period.</li>
              <li>Keep labour demand separate from wage statistics.</li>
              <li>Do not publish unsupported estimates as official trends.</li>
            </ul>
          </article>
        </div>

        <p className="admin-safety-note">
          Review records cannot yet be saved or published because the data
          workspace has not been connected. No unverified details or trend
          figures are being presented here as confirmed.
        </p>
        <form action={signOutAdmin}>
          <button className="admin-signout" type="submit">Sign out</button>
        </form>
      </section>
    </main>
  );
}
