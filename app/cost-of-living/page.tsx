"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "../components/site-header";
import { japaneseCities } from "../data/career-data";

const expenseCategories = [
  { id: "rent", label: "Accommodation and rent" },
  { id: "food", label: "Food and groceries" },
  { id: "electricity", label: "Electricity" },
  { id: "gas", label: "Gas" },
  { id: "water", label: "Water" },
  { id: "internet", label: "Internet" },
  { id: "mobile", label: "Mobile phone" },
  { id: "transport", label: "Local transportation" },
  { id: "healthcare", label: "Healthcare-related expenses" },
  { id: "personal", label: "Personal expenses" },
] as const;

type ExpenseId = (typeof expenseCategories)[number]["id"];
type CityEstimates = Record<ExpenseId, string>;

const blankEstimates = (): CityEstimates =>
  Object.fromEntries(expenseCategories.map(({ id }) => [id, ""])) as CityEstimates;

const yen = new Intl.NumberFormat("ja-JP", {
  style: "currency",
  currency: "JPY",
  maximumFractionDigits: 0,
});

export default function CostOfLivingPage() {
  const [cityA, setCityA] = useState("Tokyo");
  const [cityB, setCityB] = useState("Osaka");
  const [accommodation, setAccommodation] = useState("Private accommodation");
  const [livingArrangement, setLivingArrangement] = useState("Living alone");
  const [estimates, setEstimates] = useState<Record<string, CityEstimates>>(() =>
    Object.fromEntries(japaneseCities.map((city) => [city, blankEstimates()])),
  );

  const comparison = useMemo(() => {
    return [cityA, cityB].map((city) => {
      const cityValues = estimates[city];
      const hasValues = Object.values(cityValues).some((value) => value !== "");
      const total = Object.values(cityValues).reduce(
        (sum, value) => sum + (value === "" ? 0 : Number(value)),
        0,
      );
      return { city, hasValues, total };
    });
  }, [cityA, cityB, estimates]);
  const largestTotal = Math.max(...comparison.map(({ total }) => total), 0);

  function updateEstimate(city: string, category: ExpenseId, value: string) {
    setEstimates((current) => ({
      ...current,
      [city]: { ...current[city], [category]: value },
    }));
  }

  function updateCity(setCity: (value: string) => void, otherCity: string, value: string) {
    if (value !== otherCity) setCity(value);
  }

  return (
    <main className="portal subportal">
      <SiteHeader />
      <section className="explorer-hero cost-hero">
        <p className="eyebrow">Plan with your own assumptions</p>
        <h1>What might a month<br /><span>look like for you?</span></h1>
        <p>
          Compare a personal monthly expense plan across two Japanese cities.
          Enter amounts from sources you trust—this tool does not invent city averages.
        </p>
        <div className="explorer-actions">
          <span>JPY · monthly estimates · user-entered</span>
          <Link className="text-link" href="/salary">See vacancy salary listings <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="explorer-section">
        <div className="explorer-toolbar">
          <div>
            <p className="eyebrow">Cost of living explorer</p>
            <h2>Set up your comparison</h2>
          </div>
          <div className="cost-assumptions">
            <label>
              <span>Accommodation assumption</span>
              <select value={accommodation} onChange={(event) => setAccommodation(event.target.value)}>
                <option>Private accommodation</option>
                <option>Shared accommodation</option>
                <option>Employer or student housing</option>
              </select>
            </label>
            <label>
              <span>Living arrangement</span>
              <select value={livingArrangement} onChange={(event) => setLivingArrangement(event.target.value)}>
                <option>Living alone</option>
                <option>Living with others</option>
              </select>
            </label>
          </div>
        </div>

        <p className="cost-assumption-note">
          Assumptions help you frame a scenario; they do not automatically change the figures.
          Adjust each city&apos;s amounts yourself. Blank categories are excluded from the total.
        </p>

        <div className="city-comparison">
          {[cityA, cityB].map((city, index) => {
            const result = comparison[index];
            const cityTotal = result.total;
            const barWidth = largestTotal === 0 ? 0 : Math.round((cityTotal / largestTotal) * 100);
            return (
              <article className="city-budget-card" key={city}>
                <div className="city-budget-heading">
                  <div>
                    <p className="eyebrow">City {index + 1}</p>
                    <label className="city-picker">
                      <span className="sr-only">City {index + 1}</span>
                      <select
                        aria-label={`City ${index + 1}`}
                        value={city}
                        onChange={(event) => updateCity(index === 0 ? setCityA : setCityB, index === 0 ? cityB : cityA, event.target.value)}
                      >
                        {japaneseCities.map((item) => (
                          <option disabled={item === (index === 0 ? cityB : cityA)} key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <span className="city-budget-currency">JPY / month</span>
                </div>

                <div className="city-expense-inputs">
                  {expenseCategories.map((category) => (
                    <label key={category.id}>
                      <span>{category.label}</span>
                      <span className="yen-input">
                        <span>¥</span>
                        <input
                          aria-label={`${category.label} in ${city}`}
                          min="0"
                          onChange={(event) => updateEstimate(city, category.id, event.target.value)}
                          placeholder="Enter estimate"
                          step="1000"
                          type="number"
                          value={estimates[city][category.id]}
                        />
                      </span>
                    </label>
                  ))}
                </div>

                <div aria-live="polite" className="city-total">
                  <div className="city-total-label">
                    <span>Monthly total of entered items</span>
                    <strong>{result.hasValues ? yen.format(cityTotal) : "Add estimates"}</strong>
                  </div>
                  <div
                    aria-label={`${city} entered-expense comparison bar`}
                    aria-valuemax={largestTotal || 1}
                    aria-valuemin={0}
                    aria-valuenow={cityTotal}
                    className="comparison-bar"
                    role="meter"
                  >
                    <span style={{ width: `${barWidth}%` }} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="cost-data-note">
          <strong>These are your estimates—not official city cost statistics.</strong>
          <p>
            No rent, food, utility, transport or healthcare benchmarks are prefilled.
            Check the source, date and assumptions for every figure you enter. Actual
            costs vary by housing, household, lifestyle and individual circumstances.
          </p>
        </div>
      </section>

      <footer className="explorer-footer">
        <p>Scenario: {accommodation.toLowerCase()} · {livingArrangement.toLowerCase()}</p>
        <Link href="/industries">Explore industries <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}
