"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type VacancyStatus =
  | { kind: "loading" }
  | { kind: "live"; provider: string }
  | { kind: "demo"; notice: string }
  | { kind: "unavailable"; notice: string }
  | { kind: "error" };

export function DataReadiness() {
  const [vacancyStatus, setVacancyStatus] = useState<VacancyStatus>({
    kind: "loading",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function checkVacancySource() {
      try {
        const response = await fetch("/api/jobs", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Jobs API returned HTTP ${response.status}`);
        }

        const data = (await response.json()) as {
          source?: string;
          provider?: string;
          notice?: string;
        };
        if (data.source === "live") {
          setVacancyStatus({
            kind: "live",
            provider: data.provider || "Live provider",
          });
        } else if (data.source === "demo") {
          const notice = data.notice || "No live vacancy source is connected.";
          setVacancyStatus(
            notice.includes("temporarily unavailable")
              ? { kind: "unavailable", notice }
              : { kind: "demo", notice },
          );
        } else {
          throw new Error("Jobs API returned an unknown source status");
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setVacancyStatus({ kind: "error" });
      }
    }

    void checkVacancySource();
    return () => controller.abort();
  }, []);

  return (
    <div aria-labelledby="data-readiness-title" className="data-readiness">
      <div className="data-readiness-heading">
        <div>
          <p className="eyebrow">Data transparency</p>
          <h3 id="data-readiness-title">What is connected today?</h3>
        </div>
        <p>Listings and official statistics are different kinds of information.</p>
      </div>

      <div className="readiness-grid">
        <article className="readiness-card">
          <span className="readiness-label">Vacancy listings</span>
          {vacancyStatus.kind === "loading" && (
            <p className="readiness-state">Checking source…</p>
          )}
          {vacancyStatus.kind === "live" && (
            <>
              <p className="readiness-state is-connected">{vacancyStatus.provider} connected</p>
              <p>Listings are not staff-verified through this platform.</p>
            </>
          )}
          {vacancyStatus.kind === "demo" && (
            <>
              <p className="readiness-state is-pending">No live source connected</p>
              <p>{vacancyStatus.notice} Examples are labelled as fictional.</p>
            </>
          )}
          {vacancyStatus.kind === "unavailable" && (
            <>
              <p className="readiness-state is-error">Live source temporarily unavailable</p>
              <p>{vacancyStatus.notice} Examples are labelled as fictional.</p>
            </>
          )}
          {vacancyStatus.kind === "error" && (
            <>
              <p className="readiness-state is-error">Status unavailable</p>
              <p>Could not check the listing source. Please try the Job Explorer.</p>
            </>
          )}
          <Link href="/jobs">Open Job Explorer <span aria-hidden="true">→</span></Link>
        </article>

        <article className="readiness-card">
          <span className="readiness-label">Occupation demand statistics</span>
          <p className="readiness-state is-pending">Not connected</p>
          <p>No official labour-market demand statistics are published here yet.</p>
          <Link href="/careers">Explore career profiles <span aria-hidden="true">→</span></Link>
        </article>

        <article className="readiness-card">
          <span className="readiness-label">Official wage statistics</span>
          <p className="readiness-state is-pending">Not connected</p>
          <p>Vacancy salary figures are not official wage averages.</p>
          <Link href="/salary">View vacancy salary listings <span aria-hidden="true">→</span></Link>
        </article>
      </div>
    </div>
  );
}
