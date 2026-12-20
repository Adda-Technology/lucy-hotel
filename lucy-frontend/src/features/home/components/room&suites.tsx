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

// slides rendered before / after the active one (before is clipped at the left edge)
const BEFORE = 1;
const AFTER = 3;

export default function RoomAndSuitesComponent() {
  const [tab, setTab] = useState<TabKey>("suites");
  // unbounded position; the real slide index is mod(pos)
  const [pos, setPos] = useState(0);

  const slides = SLIDES[tab];
  const total = slides.length;
  const mod = (n: number) => ((n % total) + total) % total;

  const index = mod(pos);
  const active = slides[index];

  const changeTab = (key: TabKey) => {
    setTab(key);
    setPos(0);
  };

  // Wrap around: last -> first on next, first -> last on prev
  const prev = () => setPos((p) => p - 1);
  const next = () => setPos((p) => p + 1);

  const virtual = Array.from(
    { length: BEFORE + AFTER + 1 },
    (_, i) => pos - BEFORE + i,
  );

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
            href="/rooms&suites"
            className={buttonVariants({
              variant: "outline",
              className:
                "h-10 shrink-0 self-start rounded-none border border-foreground bg-transparent px-5 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
            })}
            style={{ border: "1px solid currentColor" }}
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

        {/* Viewport stays aligned with the Wrapper on the left and bleeds right.
            Slides are absolutely positioned by their offset from the active one,
            so the active slide always sits at the left edge. */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-6 md:hidden">
          {slides.map((slide) => (
            <Link
              key={slide.name}
              href={slide.href}
              className="relative aspect-16/10 w-[82vw] shrink-0 snap-start overflow-hidden"
            >
              <Image
                src={slide.image}
                alt={slide.name}
                fill
                sizes="82vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-xs font-semibold uppercase tracking-widest text-white">
                {slide.name}
              </span>
            </Link>
          ))}
        </div>

        <div
          className="relative mt-8 hidden w-[calc((100%+100vw)/2)] overflow-hidden [--gap:1.5rem] [--slide-w:calc(100vw-6rem)] md:block md:[--gap:3rem] md:[--slide-w:calc((min(100vw,80rem)-3rem)*0.79)]"
          style={{ height: "calc(var(--slide-w) * 10 / 16)" }}
        >
          {virtual.map((k) => {
            const slide = slides[mod(k)];
            const offset = k - pos;
            const isActive = offset === 0;

            return (
              <div
                key={`${tab}-${k}`}
                className="absolute left-0 top-0 aspect-16/10 transition-transform duration-500 ease-out"
                style={{
                  width: "var(--slide-w)",
                  transform: `translateX(calc(${offset} * (var(--slide-w) + var(--gap))))`,
                }}
              >
                <Image
                  src={slide.image}
                  alt={slide.name}
                  fill
                  sizes="(min-width: 768px) 61rem, calc(100vw - 6rem)"
                  className="object-cover"
                  priority={offset >= 0 && offset <= 1}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-500 ${
                    isActive ? "opacity-0" : "opacity-35"
                  }`}
                />
              </div>
            );
          })}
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
