import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return [{ slug: "christmas-eve-bbq" }];
}

export default function EventDetailPage() {
  return <InfoPage title="Hotel Event" description="Find event details and experiences at Lucy Hotel Dessie." />;
}
