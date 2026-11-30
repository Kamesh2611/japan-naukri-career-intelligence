"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SiteHeader } from "../components/site-header";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  salary: string;
  jlpt: string;
  description: string;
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
];

function JobsExplorer({ initialIndustry }: { initialIndustry: string }) {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState(initialIndustry);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [source, setSource] = useState("");
  const [provider, setProvider] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const loadJobs = async () => {
      setLoading(true);
      setLoadError("");

      try {
        const response = await fetch("/api/jobs", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Jobs API returned HTTP ${response.status}`);
        }

        const data = (await response.json()) as {
          jobs: Job[];
          source: string;
          provider: string;
          notice?: string;
        };
        setJobs(data.jobs);
        setSource(data.source);
        setProvider(data.provider);
        setNotice(data.notice || "");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError("Jobs could not be loaded. Please refresh and try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void loadJobs();
    return () => controller.abort();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const text = `${job.title} ${job.company} ${job.location}`.toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesIndustry = industry === "All" || job.industry === industry;
    return matchesSearch && matchesIndustry;
  });

  const selectedJob = jobs.find((job) => job.id === selectedId) ?? null;

  return (
    <main className="portal subportal jobs-portal">
      <SiteHeader />

      <section className="explorer-hero jobs-hero">
        <p className="eyebrow">Employer vacancies</p>
        <h1>Find work that fits.<br /><span>Check every detail.</span></h1>
        <p>
          Browse employer vacancy listings, separately from general occupation
          profiles. Confirm duties, requirements and pay with the original employer.
        </p>
        <div className="explorer-actions">
          <Link className="button button-dark" href="/careers">
            Explore career profiles <span aria-hidden="true">→</span>
          </Link>
          {source && (
            <span className={`job-source-badge${source === "live" ? " is-live" : ""}`}>
              {source === "live" ? "Live listings" : "Fictional demo listings"}
            </span>
          )}
        </div>
      </section>

      <section aria-label="Job explorer" className="explorer-section">
        <div className="explorer-toolbar career-toolbar">
          <div>
            <p className="eyebrow">Job explorer</p>
            <h2>Search current vacancies</h2>
          </div>
          <div className="career-filters">
            <label className="explorer-search">
              <span>Search jobs, employers or locations</span>
              <input
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Try “engineer” or “Osaka”"
                type="search"
                value={search}
              />
            </label>
            <label className="explorer-search">
              <span>Industry</span>
              <select
                onChange={(event) => setIndustry(event.target.value)}
                value={industry}
              >
                {industries.map((item) => (
                  <option key={item} value={item}>{item === "All" ? "All industries" : item}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {(notice || provider) && (
          <div className="jobs-source-note" role="status">
            {provider && <p><strong>Data source:</strong> {provider}</p>}
            {notice && <p>{notice}</p>}
            {source === "demo" && <p>These sample listings are fictional, not real vacancies.</p>}
          </div>
        )}

        <div className="career-layout jobs-layout">
          <section aria-label="Vacancy results" className="career-list jobs-list">
            {!loading && !loadError && (
              <p className="career-results-count">
                {filteredJobs.length} {filteredJobs.length === 1 ? "vacancy" : "vacancies"}
              </p>
            )}
            {loading && <p className="explorer-empty" role="status">Loading job listings…</p>}
            {loadError && <p className="explorer-empty jobs-error" role="alert">{loadError}</p>}
            {!loading && !loadError && filteredJobs.length === 0 && (
              <p className="explorer-empty">No vacancies match your search. Try another keyword or industry.</p>
            )}
            {filteredJobs.map((job) => (
              <button
                aria-pressed={selectedId === job.id}
                className={`career-result job-result${selectedId === job.id ? " is-selected" : ""}`}
                key={job.id}
                onClick={() => setSelectedId(job.id)}
                type="button"
              >
                <span className="career-result-industry">{job.industry}</span>
                <strong>{job.title}</strong>
                <span>{job.company} · {job.location}</span>
                <span className="job-result-salary">{job.salary}</span>
                <span aria-hidden="true" className="career-result-arrow">↗</span>
              </button>
            ))}
          </section>

          <aside aria-live="polite" className="career-profile jobs-profile">
            {selectedJob ? (
              <>
                <p className="eyebrow">Vacancy details</p>
                <h2>{selectedJob.title}</h2>
                <p className="career-profile-overview">{selectedJob.company}</p>
                <dl className="job-details">
                  <div><dt>Location</dt><dd>{selectedJob.location}</dd></div>
                  <div><dt>Industry</dt><dd>{selectedJob.industry}</dd></div>
                  <div><dt>Salary stated</dt><dd>{selectedJob.salary}</dd></div>
                  <div><dt>Language note</dt><dd>{selectedJob.jlpt}</dd></div>
                </dl>
                <h3>Job description</h3>
                <p className="job-description">{selectedJob.description}</p>
                <div className="verify-panel">
                  <strong>Confirm details with the employer</strong>
                  <p>Requirements and advertised pay may change. Check the original listing before making a decision.</p>
                </div>
                {selectedJob.url && (
                  <a
                    className="button button-dark"
                    href={selectedJob.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    View original vacancy <span aria-hidden="true">↗</span>
                  </a>
                )}
              </>
            ) : (
              <div className="jobs-empty-profile">
                <p className="eyebrow">Vacancy details</p>
                <h2>Select a listing</h2>
                <p>Choose a vacancy to review its employer, location, salary and source details.</p>
                {source === "demo" && <p className="profile-caveat">The current examples are fictional and are not real job openings.</p>}
              </div>
            )}
          </aside>
        </div>
      </section>

      <footer className="explorer-footer">
        <p>Vacancy salary figures are employer-reported and are not official wage averages.</p>
        <Link href="/careers">Explore occupation profiles <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}

function JobsPageContent() {
  const searchParams = useSearchParams();
  const requestedIndustry = searchParams.get("industry");
  const initialIndustry =
    requestedIndustry && industries.includes(requestedIndustry)
      ? requestedIndustry
      : "All";

  return (
    <JobsExplorer key={initialIndustry} initialIndustry={initialIndustry} />
  );
}

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <main className="portal subportal px-8 py-12 text-gray-600">
          Loading job listings…
        </main>
      }
    >
      <JobsPageContent />
    </Suspense>
  );
}
