import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return ["festive-season", "weekend-getaway", "member-rate"].map((slug) => ({ slug }));
}

export default function OfferDetailPage() {
  return <InfoPage title="Special Offer" description="Explore this special offer at Lucy Hotel Dessie." />;
}
