"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";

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

type RankedJob = {
  job: Job;
  score: number;
  reasons: string[];
  languageNote: string;
};

const industries = [
  "Information Technology",
  "Manufacturing",
  "Automotive",
  "Hospitality",
  "Logistics",
  "Electronics",
];

const languageLevels = ["N1", "N2", "N3", "N4", "N5"];

function rankJobs(
  jobs: Job[],
  profile: {
    industry: string;
    skills: string[];
    location: string;
    japaneseLevel: string;
  },
): RankedJob[] {
  return jobs
    .map((job) => {
      let score = 0;
      const reasons: string[] = [];
      const listingText = `${job.title} ${job.description}`.toLowerCase();

      if (profile.industry && job.industry === profile.industry) {
        score += 3;
        reasons.push(`Matches your preferred ${profile.industry} industry`);
      }

      const matchedSkills = profile.skills.filter((skill) =>
        listingText.includes(skill.toLowerCase()),
      );
      if (matchedSkills.length > 0) {
        score += matchedSkills.length * 2;
        reasons.push(`Role details mention: ${matchedSkills.join(", ")}`);
      }

      if (
        profile.location &&
        job.location.toLowerCase().includes(profile.location.toLowerCase())
      ) {
        score += 1;
        reasons.push(`Located in your preferred area: ${profile.location}`);
      }

      const requirement = job.jlpt.match(/\bN([1-5])\b/i)?.[1];
      let languageNote = "Japanese language requirement is not stated; verify the original listing.";
      if (requirement && profile.japaneseLevel) {
        const candidateRank = Number(profile.japaneseLevel.slice(1));
        const requirementRank = Number(requirement);
        if (candidateRank <= requirementRank) {
          languageNote = `Your ${profile.japaneseLevel} level is at or above the listing's N${requirement} preference; confirm the requirement with the employer.`;
        } else {
          languageNote = `The listing prefers N${requirement}; your ${profile.japaneseLevel} is below that preference. Confirm with the employer.`;
        }
      } else if (requirement) {
        languageNote = `The listing says N${requirement} preferred. Compare this with your level and confirm with the employer.`;
      }

      return { job, score, reasons, languageNote };
    })
    .sort((a, b) => b.score - a.score);
}

export default function CareerAdvisorPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [industry, setIndustry] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [location, setLocation] = useState("");
  const [japaneseLevel, setJapaneseLevel] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [dataNotice, setDataNotice] = useState("");
  const [source, setSource] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadJobs() {
      try {
        const response = await fetch("/api/jobs", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Jobs API returned HTTP ${response.status}`);
        }

        const data = (await response.json()) as {
          jobs?: Job[];
          source?: string;
          notice?: string;
        };
        if (!Array.isArray(data.jobs)) {
          throw new Error("Jobs API returned an invalid listing collection");
        }
        setJobs(data.jobs);
        setSource(data.source === "live" ? "live" : "demo");
        setDataNotice(data.notice || "");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError("Career listings could not be loaded. Please refresh and try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadJobs();
    return () => controller.abort();
  }, []);

  const locations = useMemo(
    () => [...new Set(jobs.map((job) => job.location).filter(Boolean))].sort(),
    [jobs],
  );
  const rankedJobs = useMemo(() => {
    const skills = skillsText
      .split(/[,\n;]/)
      .map((skill) => skill.trim())
      .filter(Boolean);

    return rankJobs(jobs, { industry, skills, location, japaneseLevel }).slice(0, 3);
  }, [industry, jobs, japaneseLevel, location, skillsText]);
  const directMatches = rankedJobs.filter((match) => match.score > 0);
  const suggestedJobs = directMatches.length > 0
    ? directMatches
    : rankedJobs;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!industry && !skillsText.trim() && !location && !japaneseLevel) {
      setFormError("Choose at least one preference so we can tailor your suggestions.");
      setSubmitted(false);
      return;
    }
    setFormError("");
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-[#0b1f3a] px-6 py-6 text-white">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="text-xl font-bold">
            Japan Naukri Career Intelligence
          </Link>
          <p className="mt-1 text-sm text-slate-300">Career Advisor</p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-10">
        <section>
          <p className="font-bold tracking-widest text-red-600">CAREER GUIDANCE</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">
            Find roles that fit your interests
          </h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Tell us what matters to you. We’ll compare your preferences with
            available listings and explain why each role appears.
          </p>
        </section>

        {dataNotice && (
          <p className="mt-7 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {dataNotice}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 rounded-2xl border bg-white p-6 shadow-sm md:grid-cols-2"
        >
          <label className="text-sm font-semibold text-slate-700">
            Preferred industry
            <select
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal"
            >
              <option value="">No preference</option>
              {industries.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Preferred location
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal"
            >
              <option value="">Any location</option>
              {locations.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Skills or interests
            <input
              type="text"
              value={skillsText}
              onChange={(event) => setSkillsText(event.target.value)}
              placeholder="For example: technical support, customer service"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 font-normal"
            />
            <span className="mt-1 block font-normal text-slate-500">
              Separate multiple skills with commas.
            </span>
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Japanese level (JLPT)
            <select
              value={japaneseLevel}
              onChange={(event) => setJapaneseLevel(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal"
            >
              <option value="">Not specified</option>
              {languageLevels.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </label>

          {formError && (
            <p className="text-sm text-red-700 md:col-span-2" role="alert">
              {formError}
            </p>
          )}
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700 md:col-span-2 md:justify-self-start"
          >
            Find my career matches
          </button>
        </form>

        <section className="mt-9" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black">Your suggestions</h2>
            {source && (
              <p className="text-sm text-slate-500">
                {source === "live" ? "Based on live listings" : "Based on fictional demo listings"}
              </p>
            )}
          </div>

          {loading && <p className="mt-4 rounded-lg bg-white p-5 text-slate-600">Loading available roles...</p>}
          {loadError && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-5 text-red-700" role="alert">
              {loadError}
            </p>
          )}
          {!loading && !loadError && !submitted && (
            <p className="mt-4 rounded-lg bg-white p-5 text-slate-600">
              Complete at least one preference above to see tailored suggestions.
            </p>
          )}
          {!loading && !loadError && submitted && rankedJobs.length === 0 && (
            <p className="mt-4 rounded-lg bg-white p-5 text-slate-600">
              No roles are currently available to compare. Try again later.
            </p>
          )}
          {!loading && !loadError && submitted && rankedJobs.length > 0 && (
            <div className="mt-4 grid gap-4">
              {directMatches.length === 0 && (
                <p className="rounded-lg border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
                  The available listing details did not show a direct industry,
                  skill, or location match. These roles are suggestions to explore,
                  not personalized matches.
                </p>
              )}
              {suggestedJobs.map(({ job, reasons, languageNote }) => (
                <article key={job.id} className="rounded-2xl border bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold text-red-600">{job.industry}</p>
                  <h3 className="mt-2 text-xl font-bold">{job.title}</h3>
                  <p className="mt-1 text-slate-600">{job.company} · {job.location}</p>
                  <p className="mt-3 font-semibold text-[#0b1f3a]">{job.salary}</p>
                  <h4 className="mt-5 font-semibold">Why this appears</h4>
                  {reasons.length > 0 ? (
                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
                      {reasons.map((reason) => <li key={reason}>{reason}</li>)}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-slate-600">
                      No direct match was found in the listing details. Explore the role and requirements before applying.
                    </p>
                  )}
                  <p className="mt-3 text-sm text-slate-600">{languageNote}</p>
                  {job.url && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block font-bold text-red-700 underline underline-offset-4"
                    >
                      View original vacancy
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-8 text-sm leading-6 text-slate-500">
          This free version uses transparent keyword and preference matching, not an AI model.
          It does not determine eligibility, visa status, or job suitability. Listings may not
          state JLPT requirements; always verify details with the employer.
          {source === "demo" && " Current examples are fictional and are not real vacancies."}
        </p>
      </div>
    </main>
  );
}
