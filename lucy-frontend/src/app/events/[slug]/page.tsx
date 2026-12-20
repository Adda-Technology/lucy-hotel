import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return [{ slug: "christmas-eve-bbq" }];
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug === "christmas-eve-bbq" ? "Christmas Eve BBQ Dinner" : "Hotel Event";
  return <InfoPage title={title} description="Join us at Lucy Hotel Dessie for a memorable hotel experience. Contact the hotel team to confirm event timings, availability, and reservations." />;
}
