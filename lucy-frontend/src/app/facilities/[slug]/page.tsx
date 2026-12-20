import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return ["swimming-pool", "fitness-center"].map((slug) => ({ slug }));
}

export default async function FacilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const titles: Record<string, string> = { "swimming-pool": "Swimming Pool", "fitness-center": "Fitness Center" };
  return <InfoPage title={titles[slug] ?? "Hotel Facilities"} description="Enjoy thoughtful facilities during your stay at Lucy Hotel Dessie. Please contact the hotel team for opening hours, access, and current availability." />;
}
