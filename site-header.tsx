import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="portal-header">
      <Link aria-label="Japan Naukri Career Intelligence home" className="brand" href="/">
        <span className="brand-mark">日</span>
        <span>
          <strong>JAPAN NAUKRI</strong>
          <small>CAREER INTELLIGENCE</small>
        </span>
      </Link>

      <nav aria-label="Main navigation" className="main-nav">
        <Link href="/jobs">Jobs</Link>
        <Link href="/industries">Industries</Link>
        <Link href="/careers">Explore careers</Link>
        <Link href="/cost-of-living">Living costs</Link>
        <Link href="/salary">Salary listings</Link>
      </nav>
    </header>
  );
}
