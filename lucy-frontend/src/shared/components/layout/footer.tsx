import Link from "next/link";
import { LayoutIcons } from "./icons";
import Wrapper from "./wrapper";

const HOTEL = {
  name: "Lucy Hotel Dessie",
  address: "Main Street, Dessie, Ethiopia",
  phone: "+251 33 111 0000",
};

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", Icon: LayoutIcons.Instagram },
  { label: "Facebook", href: "https://facebook.com", Icon: LayoutIcons.Facebook },
];

const LINKS = [
  { label: "Hotel Policies", href: "/hotel-policies", external: false },
  { label: "FAQs", href: "/faqs", external: false },
  { label: "Careers", href: "https://example.com/careers", external: true },
];

const COPYRIGHT_YEAR = 2026;

export default function FooterComponent() {
  return (
    <footer className="bg-[#0d0d0d] pb-10 pt-14 text-[#f5f2ea] md:pt-16">
      <Wrapper>
        <div className="grid gap-10 md:grid-cols-[auto_1fr_auto] md:gap-16">
          <div className="text-brand-primary">
            <LayoutIcons.Logo size={160} />
          </div>

          <div className="md:pt-6">
            <h2 className="font-heading text-2xl font-medium md:text-3xl">
              {HOTEL.name}
            </h2>
            <p className="mt-5 text-sm text-[#f5f2ea]/80">{HOTEL.address}</p>
            <p className="mt-4 text-sm text-[#f5f2ea]/80">
              Tel:{" "}
              <a
                href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
                className="transition hover:text-brand-primary-light"
              >
                {HOTEL.phone}
              </a>
            </p>
          </div>

          <div className="md:min-w-48 md:pt-12">
            <div className="flex items-center gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition hover:text-brand-primary-light"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-sm text-[#f5f2ea]/80">
              {LINKS.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition hover:text-brand-primary-light"
                    >
                      {link.label}
                      <LayoutIcons.ExternalLink className="size-4" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="transition hover:text-brand-primary-light"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-6" aria-hidden>
          <span className="h-px flex-1 bg-[#f5f2ea]/60" />
          <svg
            viewBox="0 0 100 100"
            className="size-8 shrink-0 fill-none stroke-[#f5f2ea]"
            strokeWidth="3"
            strokeLinejoin="round"
          >
            <path d="M50,3 Q58,42 97,50 Q58,58 50,97 Q42,58 3,50 Q42,42 50,3 Z" />
          </svg>
          <span className="h-px flex-1 bg-[#f5f2ea]/60" />
        </div>

        <p className="mt-6 text-center text-xs text-[#f5f2ea]/60">
          &copy; {COPYRIGHT_YEAR} {HOTEL.name}. All rights reserved.
        </p>
      </Wrapper>
    </footer>
  );
}
