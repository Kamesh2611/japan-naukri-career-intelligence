"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { SiteHeader } from "../components/site-header";
import { industries } from "../data/career-data";

export default function IndustryExplorer() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("industry");
  const validRequestedSlug =
    industries.find((industry) => industry.slug === requestedSlug)?.slug ??
    industries[0].slug;
  const [selection, setSelection] = useState<{
    urlSlug: string;
    selectedSlug: string;
  } | null>(null);
  const [search, setSearch] = useState("");
  const selectedSlug =
    selection?.urlSlug === validRequestedSlug
      ? selection.selectedSlug
      : validRequestedSlug;

  const filteredIndustries = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return industries;
    return industries.filter((industry) =>
      `${industry.name} ${industry.description} ${industry.occupations.map((role) => role.title).join(" ")}`
        .toLowerCase()
        .includes(query),
    );
  }, [search]);
  const selectedIndustry =
    industries.find((industry) => industry.slug === selectedSlug) ?? industries[0];
  const vacancyHref = selectedIndustry.vacancyIndustry
    ? `/jobs?industry=${encodeURIComponent(selectedIndustry.vacancyIndustry)}`
    : "/jobs";

  return (
    <main className="portal subportal">
      <SiteHeader />
      <section className="explorer-hero">
        <p className="eyebrow">Explore the landscape</p>
        <h1>Many industries.<br /><span>Many ways to contribute.</span></h1>
        <p>
          Browse sectors and example occupations. These learning profiles describe
          common kinds of work; they are not job vacancies or employer-confirmed requirements.
        </p>
        <div className="explorer-actions">
          <Link className="button button-dark" href="/careers">Explore occupations <span aria-hidden="true">→</span></Link>
          <span>{industries.length} industry profiles</span>
        </div>
      </section>

      <section aria-label="Industry explorer" className="explorer-section">
        <div className="explorer-toolbar">
          <div>
            <p className="eyebrow">Industry explorer</p>
            <h2>Choose a field to explore</h2>
          </div>
          <label className="explorer-search">
            <span>Search industries or occupations</span>
            <input
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Try “quality” or “care”"
              type="search"
              value={search}
            />
          </label>
        </div>

        <div className="explorer-layout">
          <div aria-label="Available industries" className="explorer-industry-list">
            {filteredIndustries.map((industry, index) => (
              <button
                aria-pressed={selectedSlug === industry.slug}
                className={`explorer-industry-card tone-${industry.color}${selectedSlug === industry.slug ? " is-selected" : ""}`}
                key={industry.slug}
                onClick={() => setSelection({
                  urlSlug: validRequestedSlug,
                  selectedSlug: industry.slug,
                })}
                type="button"
              >
                <span aria-hidden="true" className="industry-icon">{industry.icon}</span>
                <span className="explorer-industry-copy">
                  <strong>{industry.name}</strong>
                  <small>{industry.occupations.length} example occupations</small>
                </span>
                <span aria-hidden="true" className="industry-arrow">↗</span>
                <span className="sr-only">Industry {index + 1}</span>
              </button>
            ))}
            {filteredIndustries.length === 0 && (
              <p className="explorer-empty">No industries match that search.</p>
            )}
          </div>

          <article aria-live="polite" className="industry-profile">
            <span className={`industry-profile-icon tone-${selectedIndustry.color}`} aria-hidden="true">
              {selectedIndustry.icon}
            </span>
            <p className="eyebrow">Industry profile</p>
            <h2>{selectedIndustry.name}</h2>
            <p className="industry-profile-intro">{selectedIndustry.description}</p>

            <h3>Example occupations</h3>
            <div className="profile-occupation-list">
              {selectedIndustry.occupations.map((occupation) => (
                <Link
                  href={`/careers?industry=${selectedIndustry.slug}`}
                  key={occupation.title}
                >
                  <span>{occupation.title}</span><span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>

            <h3>Skills and themes to explore</h3>
            <p className="industry-profile-skills">{selectedIndustry.skills}</p>
            <p className="profile-caveat">
              Duties, qualifications, language expectations and visa eligibility
              vary by position and employer. Confirm details against the original
              vacancy and current official guidance.
            </p>
            <div className="profile-actions">
              <Link className="button button-dark" href={`/careers?industry=${selectedIndustry.slug}`}>
                Explore these occupations <span aria-hidden="true">→</span>
              </Link>
              <Link className="detail-link" href={vacancyHref}>Browse vacancies <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        </div>
      </section>

      <footer className="explorer-footer">
        <p>These profiles are for career awareness, not verified market statistics.</p>
        <Link href="/">Back to career intelligence <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}
