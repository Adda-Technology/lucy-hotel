import InfoPage from "@/src/shared/components/layout/info-page";

export function generateStaticParams() {
  return ["festive-season", "weekend-getaway", "member-rate"].map((slug) => ({ slug }));
}

export default async function OfferDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const titles: Record<string, string> = { "festive-season": "Festive Season Package", "weekend-getaway": "Weekend Getaway", "member-rate": "Member Rate" };
  return <InfoPage title={titles[slug] ?? "Special Offer"} description="Make more of your stay at Lucy Hotel Dessie with this offer. Contact our team for current availability, rates, and booking details." />;
}
