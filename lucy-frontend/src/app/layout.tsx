import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import { cn } from "@/src/shared/lib/utils";
import FooterComponent from "../shared/components/layout/footer";
import NavbarComponent from "../shared/components/layout/navabar";
import { SITE_URL } from "@/src/shared/lib/site";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lucy Hotel Dessie | Ethiopia",
    template: "%s | Lucy Hotel Dessie",
  },
  description:
    "Stay at Lucy Hotel Dessie, in the heart of Dessie, Ethiopia. Discover comfortable rooms, dining, events, and warm Ethiopian hospitality.",
  applicationName: "Lucy Hotel Dessie",
  keywords: [
    "Lucy Hotel Dessie",
    "hotel in Dessie",
    "Dessie Ethiopia hotel",
    "Ethiopian hospitality",
  ],
  openGraph: {
    type: "website",
    locale: "en_ET",
    url: "/",
    siteName: "Lucy Hotel Dessie",
    title: "Lucy Hotel Dessie | Ethiopia",
    description:
      "Stay at Lucy Hotel Dessie, in the heart of Dessie, Ethiopia. Discover comfortable rooms, dining, events, and warm Ethiopian hospitality.",
    images: [
      {
        url: "/images/logo/main.png",
        width: 1320,
        height: 704,
        alt: "Lucy Hotel Dessie",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Lucy Hotel Dessie | Ethiopia",
    description:
      "Stay at Lucy Hotel Dessie, in the heart of Dessie, Ethiopia. Discover comfortable rooms, dining, events, and warm Ethiopian hospitality.",
    images: ["/images/logo/main.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        montserrat.variable,
      )}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <NavbarComponent />
        <div className="flex-1">{children}</div>
        <FooterComponent />
      </body>
    </html>
  );
}
