import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return ["swimming-pool", "fitness-center"].map((slug) => ({ slug }));
}

export default function FacilityPage() {
  return <InfoPage title="Hotel Facilities" description="Learn about facilities and amenities available at Lucy Hotel Dessie." />;
}
