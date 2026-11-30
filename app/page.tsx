"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "./components/site-header";
import { DataReadiness } from "./components/data-readiness";
import { industries, japaneseCities } from "./data/career-data";

const cities = japaneseCities;

const yen = new Intl.NumberFormat("en-JP", {
  style: "currency",
  currency: "JPY",
  maximumFractionDigits: 0,
});

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0].slug);
  const [city, setCity] = useState("Osaka");
  const [monthlySalary, setMonthlySalary] = useState(250000);
  const [monthlyExpenses, setMonthlyExpenses] = useState(130000);
  const industry = industries.find((item) => item.slug === selectedIndustry)!;
  const remaining = monthlySalary - monthlyExpenses;

  return (
    <main className="portal">
      <SiteHeader />

      <section aria-labelledby="hero-title" className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A clearer view of work in Japan</p>
          <h1 id="hero-title">
            Your skills can take you <span>further.</span>
          </h1>
          <p className="hero-description">
            Explore careers across Japan’s industries, learn what different roles
            involve, and start planning the skills and language you’ll need.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#industries">
              Explore industries <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#budget">
              Try the monthly budget <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero-note">
            <span aria-hidden="true" className="note-icon">✳</span>
            <span>Explore options, ask questions, and make an informed plan.</span>
          </div>
        </div>

        <div aria-label="Illustration of a path from learning to a career in Japan" className="hero-art" role="img">
          <div className="art-sun" />
          <div className="art-stamp">日本<br /><span>CAREER PATHS</span></div>
          <div className="art-path">
            <span className="path-step step-one"><b>01</b>Discover</span>
            <span className="path-step step-two"><b>02</b>Prepare</span>
            <span className="path-step step-three"><b>03</b>Explore</span>
            <span className="path-line" />
          </div>
          <span className="art-caption">A world of possibilities<br />starts with a first step.</span>
          <span aria-hidden="true" className="art-flower">✳</span>
        </div>
      </section>

      <section aria-labelledby="experiences-title" className="experience-switchboard">
        <div className="experience-heading">
          <div>
            <p className="eyebrow">Student exploration</p>
            <h2 id="experiences-title">Explore career options in Japan.</h2>
          </div>
          <p>
            Explore industries, job families, vacancy listings and salary context
            while keeping verified data separate from examples.
          </p>
        </div>

        <div className="experience-grid">
          <article className="experience-card student-experience">
            <span className="experience-icon" aria-hidden="true">学</span>
            <div>
              <p className="eyebrow">For students</p>
              <h3>Explore careers in Japan</h3>
              <p>Browse industries, example occupations, vacancy listings and salary context.</p>
            </div>
            <div className="experience-actions">
              <Link className="button button-dark" href="/careers">
                Explore careers <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </div>

        <DataReadiness />
      </section>

      <div aria-label="Portal highlights" className="highlights">
        <div><strong>{String(industries.length).padStart(2, "0")}</strong><span>industries to explore</span></div>
        <span aria-hidden="true" className="highlight-divider" />
        <div><strong>01</strong><span>interactive budget example</span></div>
        <span aria-hidden="true" className="highlight-divider" />
        <div><strong>YOU</strong><span>at the center of your next step</span></div>
      </div>

      <section aria-labelledby="industries-title" className="section industries-section" id="industries">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Find your field</p>
            <h2 id="industries-title">A career in Japan is more than one industry.</h2>
          </div>
          <p className="section-intro">
            Start with what interests you. Explore the work people do, the skills
            they use, and questions to ask as you research each path.
          </p>
        </div>

        <div className="industry-layout">
          <div aria-label="Choose an industry" className="industry-grid">
            {industries.map((item, index) => (
              <button
                aria-pressed={selectedIndustry === item.slug}
                className={`industry-card tone-${item.color}${selectedIndustry === item.slug ? " is-selected" : ""}`}
                key={item.name}
                onClick={() => setSelectedIndustry(item.slug)}
                type="button"
              >
                <span className="industry-card-top">
                  <span aria-hidden="true" className="industry-icon">{item.icon}</span>
                  <span className="industry-number">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <strong>{item.name}</strong>
                <span className="industry-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>

          <aside aria-live="polite" className="industry-detail">
            <p className="eyebrow">A closer look</p>
            <h3>{industry.name}</h3>
            <p className="detail-description">{industry.description}</p>
            <h4>Example job families</h4>
            <ul className="role-list">
              {industry.occupations.map((role) => <li key={role.title}>{role.title}</li>)}
            </ul>
            <h4>Skills you may encounter</h4>
            <p className="skills-line">{industry.skills}</p>
            <p className="detail-footnote">
              Examples for exploration—not a complete list of vacancies or
              employer-confirmed requirements.
            </p>
            <div className="industry-detail-links">
              <Link className="detail-link" href={`/industries?industry=${industry.slug}`}>
                Explore industry <span aria-hidden="true">→</span>
              </Link>
              <Link className="detail-link" href={`/careers?industry=${industry.slug}`}>
                Explore occupations <span aria-hidden="true">→</span>
              </Link>
              <Link className="detail-link" href={industry.vacancyIndustry ? `/jobs?industry=${encodeURIComponent(industry.vacancyIndustry)}` : "/jobs"}>
                Browse vacancies <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="budget-title" className="budget-section" id="budget">
        <div className="budget-inner">
          <div className="budget-copy">
            <p className="eyebrow">02 / Think about the whole picture</p>
            <h2 id="budget-title">Salary is one part of the story.</h2>
            <p>
              Try an illustrative monthly budget to see how income and everyday
              costs relate. Adjust the figures to explore different scenarios.
            </p>
            <div className="budget-caveat">
              <span aria-hidden="true">ⓘ</span>
              <span>
                This is a fictional example, not a salary survey or a promise of
                savings. Real pay and expenses vary by job, employer, city and
                personal circumstances.
              </span>
            </div>
          </div>

          <div className="calculator">
            <div className="calculator-top">
              <div>
                <span className="calculator-label">MONTHLY BUDGET LAB</span>
                <h3>Make it your own</h3>
              </div>
              <label className="city-control">
                <span>City to consider</span>
                <select value={city} onChange={(event) => setCity(event.target.value)}>
                  {cities.map((item) => <option key={item}>{item}</option>)}
                </select>
                <small>Enter your own city-specific expense estimate.</small>
              </label>
            </div>

            <div className="budget-inputs">
              <label>
                <span>Illustrative gross monthly pay</span>
                <span className="yen-input"><span>¥</span><input min="0" onChange={(event) => setMonthlySalary(Number(event.target.value))} step="10000" type="number" value={monthlySalary} /></span>
              </label>
              <label>
                <span>Estimated monthly expenses</span>
                <span className="yen-input"><span>¥</span><input min="0" onChange={(event) => setMonthlyExpenses(Number(event.target.value))} step="10000" type="number" value={monthlyExpenses} /></span>
              </label>
            </div>

            <div aria-live="polite" className="budget-result">
              <div>
                <span>Illustrative amount remaining</span>
                <small>in {city} · before deductions</small>
              </div>
              <strong className={remaining < 0 ? "negative-amount" : ""}>{yen.format(remaining)}</strong>
            </div>
            <p className="calculator-footnote">
              Before income tax, social insurance and other deductions. Not take-home pay.
              Costs depend on housing, habits and individual circumstances.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="prepare-title" className="section prepare-section" id="prepare">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / Build your foundation</p>
            <h2 id="prepare-title">A practical path to getting ready.</h2>
          </div>
          <p className="section-intro">
            There’s no single checklist for every job. Use these starting points
            to guide your research, then confirm specifics with employers and official sources.
          </p>
        </div>

        <div className="prep-grid">
          <article className="prep-card">
            <span className="prep-number">01</span>
            <span aria-hidden="true" className="prep-symbol">文</span>
            <h3>Build your Japanese</h3>
            <p>Language expectations differ by role and workplace. Ask employers what communication the job actually involves.</p>
            <span className="prep-tag">JLPT levels are one reference</span>
          </article>
          <article className="prep-card">
            <span className="prep-number">02</span>
            <span aria-hidden="true" className="prep-symbol">✳</span>
            <h3>Grow relevant skills</h3>
            <p>Explore the technical, practical and people skills used in roles that interest you. Look for ways to practice them.</p>
            <span className="prep-tag">Skills vary by occupation</span>
          </article>
          <article className="prep-card">
            <span className="prep-number">03</span>
            <span aria-hidden="true" className="prep-symbol">↗</span>
            <h3>Check the requirements</h3>
            <p>Education, credentials and visa pathways depend on the occupation and your circumstances. Verify before making decisions.</p>
            <span className="prep-tag">Confirm with official guidance</span>
          </article>
        </div>
      </section>

      <section className="source-note" aria-label="About information sources">
        <span aria-hidden="true" className="source-mark">◎</span>
        <div>
          <strong>Clear about what’s known—and what isn’t.</strong>
          <p>
            Job examples on this page are for learning. The budget is fictional.
            No industry salary benchmark or universal language requirement is
            being claimed. Verify job details with the employer and official guidance.
          </p>
        </div>
        <Link href="/salary">Explore salary listings <span aria-hidden="true">→</span></Link>
      </section>

      <footer className="portal-footer">
        <Link aria-label="Japan Naukri Career Intelligence home" className="brand brand-footer" href="/">
          <span className="brand-mark">日</span>
          <span><strong>JAPAN NAUKRI</strong><small>CAREER INTELLIGENCE</small></span>
        </Link>
        <p>Explore thoughtfully. Prepare with confidence.</p>
        <span>© 2026 Japan Naukri</span>
        <Link className="portal-footer-admin" href="/admin/login">Admin sign in</Link>
      </footer>
    </main>
  );
}
