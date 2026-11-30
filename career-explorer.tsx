"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { SiteHeader } from "../components/site-header";
import { industries } from "../data/career-data";

const occupations = industries.flatMap((industry) =>
  industry.occupations.map((occupation) => ({
    ...occupation,
    industryName: industry.name,
    industrySlug: industry.slug,
    vacancyIndustry: industry.vacancyIndustry,
  })),
);

export default function CareerExplorer() {
  const searchParams = useSearchParams();
  const requestedIndustry = searchParams.get("industry");
  const initialIndustry = industries.find((industry) => industry.slug === requestedIndustry)?.slug ?? "all";
  const [filterSelection, setFilterSelection] = useState<{
    urlIndustry: string;
    selectedIndustry: string;
  } | null>(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const industryFilter =
    filterSelection?.urlIndustry === initialIndustry
      ? filterSelection.selectedIndustry
      : initialIndustry;

  const filteredOccupations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return occupations.filter((occupation) => {
      const matchesIndustry =
        industryFilter === "all" || occupation.industrySlug === industryFilter;
      const searchable = [
        occupation.title,
        occupation.overview,
        occupation.industryName,
        ...occupation.responsibilities,
        ...occupation.skillThemes,
      ].join(" ").toLowerCase();
      return matchesIndustry && searchable.includes(query);
    });
  }, [industryFilter, search]);

  const selectedOccupation =
    filteredOccupations.find((occupation) => occupation.title === selectedId) ??
    filteredOccupations[0] ??
    null;

  return (
    <main className="portal subportal">
      <SiteHeader />
      <section className="explorer-hero career-hero">
        <p className="eyebrow">Explore work, not just vacancies</p>
        <h1>What could you<br /><span>do in Japan?</span></h1>
        <p>
          Browse example occupations across industries. These general profiles
          help you explore career paths; open vacancies and employer-specific
          requirements are shown separately.
        </p>
        <div className="explorer-actions">
          <Link className="button button-dark" href="/jobs">Browse employer vacancies <span aria-hidden="true">→</span></Link>
          <span>{occupations.length} example occupation profiles</span>
        </div>
      </section>

      <section className="explorer-section">
        <div className="explorer-toolbar career-toolbar">
          <div>
            <p className="eyebrow">Job & career explorer</p>
            <h2>Find roles that interest you</h2>
          </div>
          <div className="career-filters">
            <label className="explorer-search">
              <span>Search roles, skills or tasks</span>
              <input
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Try “quality” or “communication”"
                type="search"
                value={search}
              />
            </label>
            <label className="explorer-search">
              <span>Industry</span>
              <select
                value={industryFilter}
                onChange={(event) => setFilterSelection({
                  urlIndustry: initialIndustry,
                  selectedIndustry: event.target.value,
                })}
              >
                <option value="all">All industries</option>
                {industries.map((industry) => (
                  <option key={industry.slug} value={industry.slug}>{industry.name}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="career-layout">
          <div aria-label="Example occupations" className="career-list">
            <p className="career-results-count">{filteredOccupations.length} example roles</p>
            {filteredOccupations.map((occupation) => (
              <button
                aria-pressed={selectedOccupation?.title === occupation.title}
                className={`career-result${selectedOccupation?.title === occupation.title ? " is-selected" : ""}`}
                key={`${occupation.industrySlug}-${occupation.title}`}
                onClick={() => setSelectedId(occupation.title)}
                type="button"
              >
                <span className="career-result-industry">{occupation.industryName}</span>
                <strong>{occupation.title}</strong>
                <span>{occupation.overview}</span>
                <span aria-hidden="true" className="career-result-arrow">↗</span>
              </button>
            ))}
            {filteredOccupations.length === 0 && (
              <p className="explorer-empty">No occupations match. Try a broader search.</p>
            )}
          </div>

          <aside aria-live="polite" className="career-profile">
            {selectedOccupation ? (
              <>
                <p className="eyebrow">{selectedOccupation.industryName}</p>
                <h2>{selectedOccupation.title}</h2>
                <p className="career-profile-overview">{selectedOccupation.overview}</p>

                <h3>Example responsibilities</h3>
                <ul>
                  {selectedOccupation.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>

                <h3>Skills and knowledge to explore</h3>
                <div className="career-skill-list">
                  {selectedOccupation.skillThemes.map((skill) => <span key={skill}>{skill}</span>)}
                </div>

                <div className="verify-panel">
                  <strong>Confirm these details for each actual role</strong>
                  <ul>
                    <li>Education, licences and experience</li>
                    <li>Japanese and other language expectations</li>
                    <li>Salary amount, pay period and employment conditions</li>
                    <li>Work and residence status with official sources</li>
                  </ul>
                </div>

                <Link
                  className="button button-dark"
                  href={selectedOccupation.vacancyIndustry
                    ? `/jobs?industry=${encodeURIComponent(selectedOccupation.vacancyIndustry)}`
                    : "/jobs"}
                >
                  Browse related vacancies <span aria-hidden="true">→</span>
                </Link>
              </>
            ) : (
              <p className="explorer-empty">No matching roles to show.</p>
            )}
          </aside>
        </div>
      </section>

      <footer className="explorer-footer">
        <p>These are illustrative career profiles—not employer-verified job descriptions or vacancy data.</p>
        <Link href="/industries">Back to industries <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}
