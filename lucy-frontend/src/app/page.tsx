import type { Metadata } from "next";
import HomeMainComponent from "../features/home/components/home-main";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <HomeMainComponent />;
}
