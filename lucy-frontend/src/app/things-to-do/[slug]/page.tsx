import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return ["dessie-museum", "mount-tossa", "dessie-city-market", "lake-hayq"].map((slug) => ({ slug }));
}

export default async function ThingToDoDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const titles: Record<string, string> = { "dessie-museum": "Dessie Museum", "mount-tossa": "Mount Tossa", "dessie-city-market": "Dessie City Market", "lake-hayq": "Lake Hayq" };
  return <InfoPage title={titles[slug] ?? "Things to Do in Dessie"} description="Discover the history, scenery, and everyday life of the Dessie area. Ask our hotel team for help planning your visit and arranging local transportation." />;
}
