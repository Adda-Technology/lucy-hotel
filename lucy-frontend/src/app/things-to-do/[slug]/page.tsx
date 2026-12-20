import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return ["dessie-museum", "mount-tossa", "dessie-city-market", "lake-hayq"].map((slug) => ({ slug }));
}

export default function ThingToDoDetailPage() {
  return <InfoPage title="Things to Do" description="Explore local places and plan a visit during your stay in Dessie." />;
}
