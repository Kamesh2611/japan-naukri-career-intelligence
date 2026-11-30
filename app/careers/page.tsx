import { Suspense } from "react";
import CareerExplorer from "./career-explorer";

export default function CareersPage() {
  return (
    <Suspense fallback={<main className="portal subportal px-8 py-12">Loading occupation profiles…</main>}>
      <CareerExplorer />
    </Suspense>
  );
}
