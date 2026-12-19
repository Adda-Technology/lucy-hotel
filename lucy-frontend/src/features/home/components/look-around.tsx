"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/src/shared/components/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/src/shared/components/shadcn/dialog";
import { HomeIcons } from "./icons";

type Photo = { name: string; image: string };

const PHOTOS: Photo[] = [
  { name: "Swimming Pool", image: "/images/home/look-around/img1.png" },
  { name: "Fitness Center", image: "/images/home/look-around/img2.png" },
  { name: "Restaurant", image: "/images/home/look-around/img3.png" },
  { name: "Lobby", image: "/images/home/look-around/img4.png" },
];

export default function LookAroundComponent() {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const total = PHOTOS.length;

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, total - 1));

  return (
    <section className="overflow-x-clip bg-background py-14 md:py-20">
      <h2 className="text-center font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
        Look Around
      </h2>

      {/* Track: the active slide is always centered */}
      <div className="relative mt-8 overflow-hidden [--gap:1rem] [--slide-w:78vw] md:[--gap:1.75rem] md:[--slide-w:min(45vw,52rem)]">
        <div
          className="relative left-1/2 flex w-max transition-transform duration-500 ease-out"
          style={{
            gap: "var(--gap)",
            transform: `translateX(calc(var(--slide-w) / -2 - ${index} * (var(--slide-w) + var(--gap))))`,
          }}
        >
          {PHOTOS.map((photo, i) => {
            const isActive = i === index;
            return (
              <div
                key={photo.name}
                className="relative aspect-3/2 shrink-0"
                style={{ width: "var(--slide-w)" }}
              >
                <Image
                  src={photo.image}
                  alt={photo.name}
                  fill
                  sizes="(min-width: 768px) 830px, 78vw"
                  className={`object-cover ${isActive ? "" : "cursor-pointer"}`}
                  priority={i === 0}
                  onClick={() => !isActive && setIndex(i)}
                />

                <Button
                  size="icon"
                  onClick={() => setLightbox(i)}
                  aria-label={`Enlarge ${photo.name}`}
                  className="absolute right-3 top-3 size-10 bg-black/45 text-white backdrop-blur-sm hover:bg-black/70"
                >
                  <HomeIcons.Plus className="size-5" />
                </Button>
              </div>
            );
          })}
        </div>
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
            disabled={index === 0}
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
            disabled={index === total - 1}
            aria-label="Next photo"
            className="hover:bg-transparent hover:text-brand-primary-dark"
          >
            <HomeIcons.ArrowRight className="size-5" />
          </Button>
        </div>
      </div>

      {/* Lightbox */}
      <Dialog
        open={lightbox !== null}
        onOpenChange={(open) => !open && setLightbox(null)}
      >
        <DialogContent className="max-w-5xl gap-0 p-0 sm:max-w-5xl">
          {lightbox !== null && (
            <>
              <DialogTitle className="sr-only">
                {PHOTOS[lightbox].name}
              </DialogTitle>
              <div className="relative aspect-3/2 w-full">
                <Image
                  src={PHOTOS[lightbox].image}
                  alt={PHOTOS[lightbox].name}
                  fill
                  sizes="(min-width: 1024px) 1024px, 95vw"
                  className="object-cover"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
