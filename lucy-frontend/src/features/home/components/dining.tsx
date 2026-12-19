"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { Button, buttonVariants } from "@/src/shared/components/shadcn/button";
import { HomeIcons } from "./icons";

type Venue = { name: string; description: string; image: string };

const VENUES: Venue[] = [
  {
    name: "The Lobby Lounge / The Market",
    description:
      "In the heart of the lobby is offered freshly brewed Ethiopian coffee, tea, delicious pastries, bakery items, wine and dried fruits and spices. Visit the market for takeaway items, a quick coffee to go or a bite to eat on your way to a meeting.",
    image: "/images/home/dining/img1.png",
  },
  {
    name: "Poolside Bar",
    description:
      "Relax by the pool with fresh juices, light bites and refreshing drinks served throughout the day. Replace this with your own description.",
    image: "/images/home/dining/img2.png",
  },
  {
    name: "Main Restaurant",
    description:
      "An all-day restaurant serving local and international dishes in a warm, welcoming setting. Replace this with your own description.",
    image: "/images/home/dining/img3.png",
  },
];

export default function DiningComponent() {
  const [index, setIndex] = useState(0);
  const total = VENUES.length;
  const active = VENUES[index];

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, total - 1));

  return (
    <section className="overflow-x-clip bg-secondary py-14 md:py-16">
      {/* Header */}
      <Wrapper className="flex items-start justify-between gap-6">
        <h2 className="font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
          Dining
        </h2>
        <Link
          href="/dining"
          className={buttonVariants({
            variant: "outline",
            className:
              "h-10 shrink-0 border border-foreground bg-transparent px-4 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
          })}
        >
          Explore all dining ({total})
        </Link>
      </Wrapper>

      {/* Body: text column + carousel that bleeds off the right edge */}
      <Wrapper className="mt-10">
        <div className="flex flex-col gap-8 md:w-[calc((100%+100vw)/2)] md:flex-row md:gap-0 [--gap:1rem] [--slide-w:calc(100vw-6rem)] md:[--gap:2rem] md:[--slide-w:calc(min(100vw,80rem)-3rem-20rem)]">
          {/* Text column */}
          <div className="md:mr-10 md:w-70 md:shrink-0">
            <div key={active.name} className="animate-in fade-in duration-500">
              <h3 className="font-heading text-2xl font-semibold leading-tight text-foreground">
                {active.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {active.description}
              </p>
            </div>
          </div>

          {/* Carousel viewport: earlier slides are clipped at its left edge */}
          <div className="min-w-0 flex-1 overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                gap: "var(--gap)",
                transform: `translateX(calc(${index} * -1 * (var(--slide-w) + var(--gap))))`,
              }}
            >
              {VENUES.map((venue, i) => (
                <div
                  key={venue.name}
                  className="relative aspect-[1.9/1] shrink-0"
                  style={{ width: "var(--slide-w)" }}
                >
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    sizes="(min-width: 768px) 860px, 85vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrapper>

      {/* Pager */}
      <Wrapper className="mt-6 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous venue"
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
          aria-label="Next venue"
          className="hover:bg-transparent hover:text-brand-primary-dark"
        >
          <HomeIcons.ArrowRight className="size-5" />
        </Button>
      </Wrapper>
    </section>
  );
}
