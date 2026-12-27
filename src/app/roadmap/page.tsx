import { Suspense } from "react";
import MyRoadmapPage from "@/components/roadmap/MyRoadmapPage";

export const metadata = {
  title: "My roadmap",
  description:
    "Check off each stop on your free IT roadmap and watch the line catch up.",
};

export default function RoadmapIndexPage() {
  return (
    <Suspense
      fallback={
        <main className="nx-wrap" style={{ padding: "48px 16px" }}>
          <p>Loading your roadmap…</p>
        </main>
      }
    >
      <MyRoadmapPage />
    </Suspense>
  );
}
