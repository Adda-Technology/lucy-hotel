"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";

import { HomeIcons } from "./icons";
import { Button, buttonVariants } from "@/src/shared/components/shadcn/button";

type Offer = {
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  bullets?: string[];
  image: string;
  href: string;
};

const OFFERS: Offer[] = [
  {
    title: "Festive Season Package",
    subtitle: "Enjoy a stay designed for the whole family.",
    paragraphs: [
      "Reconnect with home and create memorable moments with your loved ones while enjoying our warm hospitality.",
    ],
    bullets: ["Complimentary breakfast for two adults..."],
    image: "/images/home/offers/img1.png",
    href: "/offers/festive-season",
  },
  {
    title: "Weekend Getaway",
    subtitle: "Weekend special package",
    bullets: [
      "Rate: From USD 100 per night (single or double occupancy)",
      "Early check-in and late check-out (subject to availability)",
      "Complimentary daily breakfast during the stay",
      "Upgrade to the next room category (subject to availability)...",
    ],
    image: "/images/home/offers/img2.png",
    href: "/offers/weekend-getaway",
  },
  {
    title: "Member Rate",
    paragraphs: [
      "There is more to earn and enjoy when you book smart, directly with us.",
      "Not a member yet? Join now or as you book your stay to enjoy exclusive member benefits...",
    ],
    image: "/images/home/offers/img3.png",
    href: "/offers/member-rate",
  },
];

export default function SpecialOfferComponent() {
  const [index, setIndex] = useState(0);
  const total = OFFERS.length;

  // Wrap around: first -> last on prev, last -> first on next
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="relative overflow-x-clip bg-muted py-14 md:py-16">
      {/* Notch clip for the card images (scales with the element) */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden
        focusable="false"
      >
        <defs>
          <clipPath id="offer-notch" clipPathUnits="objectBoundingBox">
            <path d="M0,0 L1,0 L1,1 L0,1 L0,0.62 Q0.06,0.5 0,0.38 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Header */}
      <Wrapper className="flex flex-col items-start gap-6 sm:flex-row sm:justify-between">
        <h2 className="font-heading text-4xl font-light uppercase tracking-[0.15em] text-foreground md:text-5xl">
          Special Offers
        </h2>
        <Link
          href="/offers"
          className={buttonVariants({
            variant: "outline",
            className:
              "h-9 shrink-0 border border-foreground bg-transparent px-4 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
          })}
          style={{ border: "1px solid currentColor" }}
        >
          View All Offers
        </Link>
      </Wrapper>

      {/* Track: full-bleed, active card flush with the Wrapper's left edge */}
      <div className="mt-8 overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out [--gap:1.5rem] [--slide-w:calc(100vw-4rem)] md:[--gap:3.5rem] md:[--slide-w:calc((min(100vw,80rem)-3rem)*0.74)]"
          style={{
            paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))",
            gap: "var(--gap)",
            transform: `translateX(calc(${index} * -1 * (var(--slide-w) + var(--gap))))`,
          }}
        >
          {OFFERS.map((offer) => (
            <article
              key={offer.title}
              className="flex shrink-0 flex-col gap-6 bg-card p-6 md:min-h-90 md:flex-row md:gap-10 md:p-8"
              style={{ width: "var(--slide-w)" }}
            >
              {/* Text */}
              <div className="flex flex-1 flex-col justify-between gap-6">
                <div>
                  <h3 className="font-heading text-2xl font-semibold uppercase tracking-wide text-foreground">
                    {offer.title}
                  </h3>

                  {offer.subtitle && (
                    <p className="mt-6 text-sm font-semibold text-foreground">
                      {offer.subtitle}
                    </p>
                  )}

                  {offer.paragraphs?.map((p) => (
                    <p
                      key={p}
                      className="mt-4 text-sm leading-relaxed text-muted-foreground"
                    >
                      {p}
                    </p>
                  ))}

                  {offer.bullets && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-foreground">
                      {offer.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <Link
                  href={offer.href}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "h-9 w-fit border border-foreground bg-transparent px-4 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
                  })}
                  style={{ border: "1px solid currentColor" }}
                >
                  Read More
                </Link>
              </div>

              {/* Image with notch */}
              <div
                className="relative aspect-[1.4] w-full shrink-0 md:w-[42%] md:self-start"
                style={{ clipPath: "url(#offer-notch)" }}
              >
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  sizes="(min-width: 768px) 400px, 90vw"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Pager */}
      <Wrapper className="mt-5 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={prev}
          aria-label="Previous offer"
          className="hover:bg-transparent hover:text-brand-primary-dark"
        >
          <HomeIcons.ArrowLeft className="size-5" />
        </Button>
        <span className="text-xs font-semibold tabular-nums tracking-widest">
          {index + 1} / {total}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={next}
          aria-label="Next offer"
          className="hover:bg-transparent hover:text-brand-primary-dark"
        >
          <HomeIcons.ArrowRight className="size-5" />
        </Button>
      </Wrapper>
    </section>
  );
}
