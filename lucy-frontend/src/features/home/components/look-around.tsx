"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/shared/components/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/src/shared/components/shadcn/dialog";
import { HomeIcons } from "./icons";

type Photo = {
  name: string;
  image: string;
  description: string;
  href: string;
};

const PHOTOS: Photo[] = [
  {
    name: "Swimming Pool",
    image: "/images/home/look-around/img1.png",
    description:
      "Unwind by our outdoor pool, with sun loungers and open views over the city, the perfect place to relax after a day of meetings or sightseeing.",
    href: "/facilities/swimming-pool",
  },
  {
    name: "Fitness Center",
    image: "/images/home/look-around/img2.png",
    description:
      "Stay on track with our bright, fully equipped fitness center, featuring cardio machines, strength equipment and plenty of space to train.",
    href: "/facilities/fitness-center",
  },
  {
    name: "Restaurant",
    image: "/images/home/look-around/img3.png",
    description:
      "Enjoy a memorable dining experience with fresh local flavors and international favorites, served in a warm and welcoming setting.",
    href: "/dining",
  },
  {
    name: "Lobby",
    image: "/images/home/look-around/img4.png",
    description:
      "Step into our elegant lobby, where warm hospitality greets you from the moment you arrive.",
    href: "/about/lobby",
  },
];

const total = PHOTOS.length;
const mod = (n: number) => ((n % total) + total) % total;

// how many slides to render on each side of the active one
const VISIBLE_SIDE = 2;

export default function LookAroundComponent() {
  // unbounded position; the real photo index is mod(pos)
  const [pos, setPos] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const index = mod(pos);
  const prev = () => setPos((p) => p - 1);
  const next = () => setPos((p) => p + 1);

  // dialog navigation (wraps around)
  const lightboxPrev = () =>
    setLightbox((l) => (l === null ? l : (l - 1 + total) % total));
  const lightboxNext = () =>
    setLightbox((l) => (l === null ? l : (l + 1) % total));

  const active = lightbox !== null ? PHOTOS[lightbox] : null;

  const virtual = Array.from(
    { length: VISIBLE_SIDE * 2 + 1 },
    (_, i) => pos - VISIBLE_SIDE + i,
  );

  return (
    <section className="overflow-x-clip bg-background py-14 md:py-20">
      <h2 className="text-center font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
        Look Around
      </h2>

      {/* Track: active slide centered, neighbours wrap around on both sides */}
      <div
        className="relative mt-8 overflow-hidden [--gap:1rem] [--slide-w:78vw] md:[--gap:1.75rem] md:[--slide-w:min(45vw,52rem)]"
        style={{ height: "calc(var(--slide-w) * 2 / 3)" }}
      >
        {virtual.map((k) => {
          const photo = PHOTOS[mod(k)];
          const offset = k - pos;
          const isActive = offset === 0;

          return (
            <div
              key={k}
              className="absolute left-1/2 top-0 aspect-3/2 transition-transform duration-500 ease-out"
              style={{
                width: "var(--slide-w)",
                transform: `translateX(calc(var(--slide-w) / -2 + ${offset} * (var(--slide-w) + var(--gap))))`,
              }}
            >
              <Image
                src={photo.image}
                alt={photo.name}
                fill
                sizes="(min-width: 768px) 830px, 78vw"
                className={`object-cover ${isActive ? "" : "cursor-pointer"}`}
                priority={Math.abs(offset) <= 1}
                onClick={() => !isActive && setPos(k)}
              />

              <Button
                size="icon"
                onClick={() => setLightbox(mod(k))}
                aria-label={`Enlarge ${photo.name}`}
                className="absolute right-3 top-3 size-10 bg-black/45 text-white backdrop-blur-sm hover:bg-black/70"
              >
                <HomeIcons.Plus className="size-5" />
              </Button>
            </div>
          );
        })}
      </div>

      {/* Caption + pager, same width as the active slide and centered */}
      <div
        className="mx-auto mt-4 flex items-center justify-between [--slide-w:78vw] md:[--slide-w:min(45vw,52rem)]"
        style={{ width: "var(--slide-w)" }}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
          {PHOTOS[index].name}
        </p>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={prev}
            aria-label="Previous photo"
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
            aria-label="Next photo"
            className="hover:bg-transparent hover:text-brand-primary-dark"
          >
            <HomeIcons.ArrowRight className="size-5" />
          </Button>
        </div>
      </div>

      {/* Lightbox: image left, content right */}
      {/* Lightbox: full-screen, image left, content right */}
      <Dialog
        open={lightbox !== null}
        onOpenChange={(open) => !open && setLightbox(null)}
      >
        <DialogContent className="inset-x-0 top-auto bottom-0 left-auto flex h-[90dvh] w-full max-w-none translate-x-0 translate-y-0 gap-0 overflow-y-auto overflow-x-hidden rounded-t-2xl border-0 bg-background p-4 sm:max-w-none sm:p-6 md:inset-x-auto md:top-1/2 md:bottom-auto md:left-1/2 md:h-[90vh] md:w-[90vw] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-none md:p-12">
          {active && lightbox !== null && (
            <>
              {/* Decorative shape, top right */}
              <svg
                aria-hidden
                viewBox="0 0 600 700"
                preserveAspectRatio="none"
                className="pointer-events-none absolute right-0 top-0 hidden h-[85%] w-[38%] text-muted md:block"
              >
                <path
                  d="M180,0 H600 V420 Q400,520 330,700 Q300,380 0,150 Q120,100 180,0 Z"
                  fill="currentColor"
                />
              </svg>

              <div className="relative m-auto w-full">
                <DialogTitle className="font-heading text-3xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
                  Look Around
                </DialogTitle>

                <div className="mt-8 grid gap-6 md:grid-cols-[52%_1fr] md:gap-12">
                  {/* Image + pager */}
                  <div>
                    <div
                      key={active.image}
                      className="relative aspect-3/2 w-full animate-in fade-in duration-500"
                    >
                      <Image
                        src={active.image}
                        alt={active.name}
                        fill
                        sizes="(min-width: 1280px) 700px, 95vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={lightboxPrev}
                        aria-label="Previous photo"
                        className="hover:bg-transparent hover:text-brand-primary-dark"
                      >
                        <HomeIcons.ArrowLeft className="size-5" />
                      </Button>
                      <span className="text-xs font-semibold tabular-nums tracking-widest">
                        {lightbox + 1} / {total}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={lightboxNext}
                        aria-label="Next photo"
                        className="hover:bg-transparent hover:text-brand-primary-dark"
                      >
                        <HomeIcons.ArrowRight className="size-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    key={active.name}
                    className="animate-in fade-in duration-500"
                  >
                    <h3 className="font-heading text-xl font-light uppercase tracking-[0.2em] text-foreground">
                      {active.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-foreground">
                      {active.description}
                    </p>
                    <Link
                      href={active.href}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground hover:text-brand-primary-dark"
                    >
                      Learn More
                      <HomeIcons.ArrowRight className="size-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
