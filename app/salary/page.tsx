"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "../components/site-header";

type SalaryJob = {
  id: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  salary: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  salaryIsPredicted?: boolean;
  createdAt?: string | null;
  url: string;
};

const industries = [
  "All",
  "Information Technology",
  "Manufacturing",
  "Automotive",
  "Hospitality",
  "Logistics",
  "Electronics",
  "Other",
];

const yen = new Intl.NumberFormat("ja-JP", {
  style: "currency",
  currency: "JPY",
  maximumFractionDigits: 0,
});

function formatSalary(job: SalaryJob) {
  if (job.salaryMin != null && job.salaryMax != null) {
    return `${yen.format(job.salaryMin)} – ${yen.format(job.salaryMax)}`;
  }
  if (job.salaryMin != null) return `From ${yen.format(job.salaryMin)}`;
  if (job.salaryMax != null) return `Up to ${yen.format(job.salaryMax)}`;
  return job.salary || "Salary not disclosed";
}

export default function SalaryPage() {
  const [jobs, setJobs] = useState<SalaryJob[]>([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [source, setSource] = useState("");
  const [provider, setProvider] = useState("");
  const [notice, setNotice] = useState("");
  const [fetchedAt, setFetchedAt] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadSalaryListings() {
      try {
        const response = await fetch("/api/jobs", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Jobs API returned HTTP ${response.status}`);
        }

        const data = (await response.json()) as {
          jobs?: SalaryJob[];
          provider?: string;
          source?: string;
          notice?: string;
          fetchedAt?: string;
        };
        if (!Array.isArray(data.jobs)) {
          throw new Error("Jobs API returned an invalid listing collection");
        }

        setJobs(data.jobs);
        setSource(data.source === "live" ? "live" : "demo");
        setProvider(data.provider || "");
        setNotice(data.notice || "");
        setFetchedAt(data.fetchedAt || "");
      } catch (loadError) {
        if (loadError instanceof DOMException && loadError.name === "AbortError") {
          return;
        }
        setError("Salary listings could not be loaded. Please refresh and try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadSalaryListings();
    return () => controller.abort();
  }, []);

  const locations = useMemo(
    () => [...new Set(jobs.map((job) => job.location).filter(Boolean))].sort(),
    [jobs],
  );
  const filteredJobs = jobs.filter((job) => {
    const searchText = `${job.title} ${job.company} ${job.location}`.toLowerCase();
    return (
      searchText.includes(search.toLowerCase()) &&
      (location === "All" || job.location === location) &&
      (industry === "All" || job.industry === industry)
    );
  });
  const disclosedSalaryCount = filteredJobs.filter(
    (job) =>
      job.salaryMin != null ||
      job.salaryMax != null ||
      (job.salary !== "" && job.salary !== "Salary not provided"),
  ).length;
  const selectedJob =
    filteredJobs.find((job) => job.id === selectedId) ?? filteredJobs[0] ?? null;

  return (
    <main className="portal subportal">
      <SiteHeader />

      <section className="explorer-hero">
        <p className="eyebrow">Salary intelligence</p>
        <h1>Explore salaries.<br /><span>Check every detail.</span></h1>
        <p>
          Compare pay information shown in current job listings. Figures are
          displayed as provided by the source; pay periods are not inferred.
        </p>
        <div className="explorer-actions">
          <Link className="button button-dark" href="/jobs">
            Browse employer vacancies <span aria-hidden="true">→</span>
          </Link>
          {source && (
            <span className={`job-source-badge${source === "live" ? " is-live" : ""}`}>
              {source === "live" ? "Live listings" : "Fictional demo listings"}
            </span>
          )}
        </div>
      </section>

      <section aria-label="Salary listings" className="explorer-section">
        <div className="explorer-toolbar career-toolbar">
          <div>
            <p className="eyebrow">Salary explorer</p>
            <h2>Compare advertised salaries</h2>
          </div>
          <div className="career-filters salary-filters">
            <label className="explorer-search">
              <span>Search roles or employers</span>
              <input
                type="search"
                placeholder="Job title, employer, or city"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="explorer-search">
              <span>Industry</span>
              <select
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
              >
                {industries.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="explorer-search">
              <span>Location</span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                <option value="All">All locations</option>
                {locations.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {(notice || provider || fetchedAt) && (
          <div className="jobs-source-note" role="status">
            {provider && <p><strong>Data source:</strong> {provider}</p>}
            {notice && <p>{notice}</p>}
            {source === "demo" && <p>These sample listings are fictional, not real vacancies.</p>}
            {fetchedAt && <p>Retrieved {new Date(fetchedAt).toLocaleString()}</p>}
          </div>
        )}

        <div className="career-layout jobs-layout salary-layout">
          <section aria-label="Salary results" className="career-list jobs-list">
            {!loading && !error && (
              <p className="career-results-count">
                {filteredJobs.length} listings · {disclosedSalaryCount} show salary information
              </p>
            )}
            {loading && <p className="explorer-empty" role="status">Loading salary listings…</p>}
            {error && <p className="explorer-empty jobs-error" role="alert">{error}</p>}
            {!loading && !error && filteredJobs.length === 0 && (
              <p className="explorer-empty">No listings match these filters.</p>
            )}
            {!loading && !error && filteredJobs.map((job) => (
              <button
                aria-pressed={selectedJob?.id === job.id}
                className={`career-result job-result${selectedJob?.id === job.id ? " is-selected" : ""}`}
                key={job.id}
                onClick={() => setSelectedId(job.id)}
                type="button"
              >
                <span className="career-result-industry">{job.industry}</span>
                <strong>{job.title}</strong>
                <span>{job.company} · {job.location}</span>
                <span className="job-result-salary">{formatSalary(job)}</span>
                <span aria-hidden="true" className="career-result-arrow">↗</span>
              </button>
            ))}
          </section>

          <aside aria-live="polite" className="career-profile jobs-profile salary-profile">
            {selectedJob ? (
              <>
                <p className="eyebrow">Salary listing</p>
                <h2>{selectedJob.title}</h2>
                <p className="career-profile-overview">{selectedJob.company}</p>
                <dl className="job-details">
                  <div><dt>Industry</dt><dd>{selectedJob.industry}</dd></div>
                  <div><dt>Location</dt><dd>{selectedJob.location}</dd></div>
                  <div><dt>Advertised salary</dt><dd>{formatSalary(selectedJob)}</dd></div>
                  {selectedJob.createdAt && (
                    <div><dt>Listed</dt><dd>{new Date(selectedJob.createdAt).toLocaleDateString()}</dd></div>
                  )}
                </dl>
                <p className="profile-caveat">
                  Vacancy figure only. Confirm the pay period and whether the amount
                  is gross or net in the original listing.
                </p>
                {selectedJob.salaryIsPredicted && (
                  <p className="salary-estimate-note">Estimated by the listing provider.</p>
                )}
                {selectedJob.url && (
                  <a
                    className="button button-dark"
                    href={selectedJob.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    View original listing <span aria-hidden="true">↗</span>
                  </a>
                )}
              </>
            ) : (
              <div className="jobs-empty-profile">
                <p className="eyebrow">Salary details</p>
                <h2>No listing selected</h2>
                <p>Choose a listing to review its advertised pay and source details.</p>
                {source === "demo" && (
                  <p className="profile-caveat">The current examples are fictional and are not real job openings.</p>
                )}
              </div>
            )}
          </aside>
        </div>
      </section>

      <footer className="explorer-footer">
        <p>
          {source === "live"
            ? "Advertised vacancy figures are not official wage averages. Confirm amounts and employment conditions with the original employer."
            : "These fictional samples are for demonstration only—not real vacancies or verified salary benchmarks."}
        </p>
        <Link href="/jobs">Browse vacancies <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}
