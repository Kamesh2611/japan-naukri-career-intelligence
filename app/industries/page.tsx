import { Suspense } from "react";
import IndustryExplorer from "./industry-explorer";

export default function IndustriesPage() {
  return (
    <Suspense fallback={<main className="portal subportal px-8 py-12">Loading industry profiles…</main>}>
      <IndustryExplorer />
    </Suspense>
  );
}
