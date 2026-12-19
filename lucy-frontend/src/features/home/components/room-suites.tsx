"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { HomeIcons } from "./icons";
import { Button, buttonVariants } from "@/src/shared/components/shadcn/button";

type Slide = { name: string; image: string; href: string };
type TabKey = "suites" | "rooms";

const SLIDES: Record<TabKey, Slide[]> = {
  suites: [
    {
      name: "Regency Suite",
      image: "/images/home/room-suite/suite/img1.png",
      href: "/rooms/regency-suite",
    },
    {
      name: "Executive Suite",
      image: "/images/home/room-suite/suite/img2.png",
      href: "/rooms/executive-suite",
    },
    {
      name: "Presidential Suite",
      image: "/images/home/room-suite/suite/img3.png",
      href: "/rooms/presidential-suite",
    },
    {
      name: "Suite 4",
      image: "/images/home/room-suite/suite/img4.png",
      href: "/rooms",
    },
    {
      name: "Suite 5",
      image: "/images/home/room-suite/suite/img5.png",
      href: "/rooms",
    },
    {
      name: "Suite 6",
      image: "/images/home/room-suite/suite/img6.png",
      href: "/rooms",
    },
    {
      name: "Suite 7",
      image: "/images/home/room-suite/suite/img7.png",
      href: "/rooms",
    },
  ],
  rooms: [
    {
      name: "King Room",
      image: "/images/home/room-suite/room/img1.png",
      href: "/rooms/king-room",
    },
    {
      name: "Twin Room",
      image: "/images/home/room-suite/room/img2.png",
      href: "/rooms/twin-room",
    },
    {
      name: "Deluxe Room",
      image: "/images/home/room-suite/room/img3.png",
      href: "/rooms/deluxe-room",
    },
    {
      name: "Room 4",
      image: "/images/home/room-suite/room/img4.png",
      href: "/rooms",
    },
    {
      name: "Room 5",
      image: "/images/home/room-suite/room/img5.png",
      href: "/rooms",
    },
    {
      name: "Room 6",
      image: "/images/home/room-suite/room/img6.png",
      href: "/rooms",
    },
    {
      name: "Room 7",
      image: "/images/home/room-suite/room/img7.png",
      href: "/rooms",
    },
  ],
};

const TABS: { key: TabKey; label: string }[] = [
  { key: "suites", label: "Suites" },
  { key: "rooms", label: "Rooms" },
];

export default function RoomAndSuitesComponent() {
  const [tab, setTab] = useState<TabKey>("suites");
  const [index, setIndex] = useState(0);

  const slides = SLIDES[tab];
  const total = slides.length;
  const active = slides[index];

  const changeTab = (key: TabKey) => {
    setTab(key);
    setIndex(0);
  };

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, total - 1));

  return (
    <section className="relative overflow-x-clip bg-background py-16 md:py-20">
      {/* Header: sits inside the Wrapper */}
      <Wrapper>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-4xl font-light uppercase tracking-[0.15em] text-foreground md:text-5xl">
              Rooms &amp; Suites
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
              Explore our well-appointed rooms and suites, designed for comfort
              whether you are visiting for business or leisure. Replace this
              with your own short description.
            </p>
          </div>

          <Link
            href="/rooms"
            className={buttonVariants({
              variant: "outline",
              className:
                "h-10 shrink-0 self-start rounded-none border border-foreground bg-transparent px-5 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
            })}
          >
            All Rooms &amp; Suites
          </Link>
        </div>

        {/* Tabs */}
        <div
          className="mt-10 flex gap-2"
          role="tablist"
          aria-label="Room categories"
        >
          {TABS.map((t) => {
            const isActive = tab === t.key;
            return (
              <Button
                key={t.key}
                role="tab"
                aria-selected={isActive}
                variant="ghost"
                onClick={() => changeTab(t.key)}
                className={`h-auto rounded-none border-0 border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-transparent ${
                  isActive
                    ? "border-brand-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </Button>
            );
          })}
        </div>
        {/* Viewport stays aligned with the Wrapper on the left and bleeds right. */}
        <div className="mt-8 w-[calc((100%+100vw)/2)] overflow-hidden [--gap:1.5rem] [--slide-w:calc(100vw-6rem)] md:[--gap:3rem] md:[--slide-w:calc((min(100vw,80rem)-3rem)*0.79)]">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              gap: "var(--gap)",
              transform: `translateX(calc(${index} * -1 * (var(--slide-w) + var(--gap))))`,
            }}
          >
            {slides.map((slide, i) => (
              <div
                key={slide.name}
                className="relative aspect-16/10 shrink-0"
                style={{ width: "var(--slide-w)" }}
              >
                <Image
                  src={slide.image}
                  alt={slide.name}
                  fill
                  sizes="(min-width: 768px) 61rem, calc(100vw - 6rem)"
                  className="object-cover"
                  priority={i === 0}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-500 ${
                    i === index ? "opacity-0" : "opacity-35"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </Wrapper>

      {/* Caption + pager: back inside the Wrapper */}
      <Wrapper className="mt-6 flex items-center justify-between">
        <Link
          href={active.href}
          className="group flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-foreground transition hover:text-brand-primary-dark"
        >
          {active.name}
          <HomeIcons.ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous"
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
            disabled={index === total - 1}
            aria-label="Next"
            className="hover:bg-transparent hover:text-brand-primary-dark"
          >
            <HomeIcons.ArrowRight className="size-5" />
          </Button>
        </div>
      </Wrapper>
    </section>
  );
}
