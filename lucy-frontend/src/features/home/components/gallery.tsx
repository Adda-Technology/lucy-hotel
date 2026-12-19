"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Image from "next/image";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { Button } from "@/src/shared/components/shadcn/button";
import { HomeIcons } from "./icons";

type GalleryImage = { src: string; alt: string; featured?: boolean };

// Pattern: 6 small, featured, 6 small, featured, 6 small.
// Keep an even number of small images between featured tiles so no column has an empty slot.
const IMAGES: GalleryImage[] = [
  { src: "/images/home/gallery/img1.png", alt: "Suite" },
  { src: "/images/home/gallery/img2.png", alt: "Guest suite" },
  { src: "/images/home/gallery/img3.png", alt: "Suite interior" },
  { src: "/images/home/gallery/img4.png", alt: "Suite bedroom" },
  { src: "/images/home/gallery/img5.png", alt: "Suite living area" },
  { src: "/images/home/gallery/img6.png", alt: "Suite details" },
  { src: "/images/home/gallery/img7.png", alt: "Suite", featured: true },
  { src: "/images/home/gallery/img8.png", alt: "Guest room" },
  { src: "/images/home/gallery/img9.png", alt: "Guest room interior" },
  { src: "/images/home/gallery/img10.png", alt: "Room details" },
  { src: "/images/home/gallery/img11.png", alt: "Guest room" },
  { src: "/images/home/gallery/img12.png", alt: "Guest room" },
  { src: "/images/home/gallery/img13.png", alt: "Guest room interior" },
  { src: "/images/home/gallery/img14.png", alt: "Guest room", featured: true },
  { src: "/images/home/gallery/img15.png", alt: "Suite" },
  { src: "/images/home/gallery/img16.png", alt: "Guest room" },
  { src: "/images/home/gallery/img17.png", alt: "Guest suite" },
  { src: "/images/home/gallery/img18.png", alt: "Guest room interior" },
  { src: "/images/home/gallery/img19.png", alt: "Suite interior" },
  { src: "/images/home/gallery/img20.png", alt: "Guest room" },
  { src: "/images/home/gallery/img21.png", alt: "Suite" },
  { src: "/images/home/gallery/img22.png", alt: "Guest suite" },
  { src: "/images/home/gallery/img23.png", alt: "Suite interior" },
  { src: "/images/home/gallery/img24.png", alt: "Suite bedroom" },
  { src: "/images/home/gallery/img25.png", alt: "Suite living area" },
  { src: "/images/home/gallery/img26.png", alt: "Suite details" },
  { src: "/images/home/gallery/img27.png", alt: "Suite" },
  { src: "/images/home/gallery/img28.png", alt: "Guest room" },
  { src: "/images/home/gallery/img29.png", alt: "Guest room interior" },
  { src: "/images/home/gallery/img30.png", alt: "Room details" },
  { src: "/images/home/gallery/img31.png", alt: "Guest room" },
  { src: "/images/home/gallery/img32.png", alt: "Guest room" },
  { src: "/images/home/gallery/img33.png", alt: "Guest room interior" },
  { src: "/images/home/gallery/img34.png", alt: "Guest room" },
];

const FEATURED_COUNT = IMAGES.filter((i) => i.featured).length;

const featuredTiles = (scroller: HTMLElement | null) =>
  Array.from(scroller?.querySelectorAll<HTMLElement>("[data-featured]") ?? []);

// Sizes follow the viewport: cell is about 228px at 1840px wide (as in the reference)
const SIZE_VARS = {
  "--cell": "clamp(9rem, 12.4vw, 16rem)",
  "--col-gap": "clamp(0.75rem, 1.6vw, 2rem)",
  "--row-gap": "clamp(0.625rem, 1.15vw, 1.5rem)",
} as CSSProperties;

export default function GalleryComponent() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  // Scroll so the given featured tile is centered in the carousel
  const centerOn = useCallback((index: number, behavior: ScrollBehavior) => {
    const scroller = scrollerRef.current;
    const tile = featuredTiles(scroller)[index];
    if (!scroller || !tile) return;

    const s = scroller.getBoundingClientRect();
    const t = tile.getBoundingClientRect();
    const left =
      scroller.scrollLeft + (t.left - s.left) + t.width / 2 - s.width / 2;

    scroller.scrollTo({ left, behavior });
  }, []);

  // Work out which featured tile is closest to the center
  const syncActive = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const s = scroller.getBoundingClientRect();
    const center = s.left + s.width / 2;

    let best = 0;
    let bestDistance = Infinity;
    featuredTiles(scroller).forEach((tile, i) => {
      const r = tile.getBoundingClientRect();
      const distance = Math.abs(r.left + r.width / 2 - center);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });

    activeRef.current = best;
    setActive(best);
  }, []);

  // On load: center the first featured tile, and keep the active one centered on resize
  useEffect(() => {
    centerOn(0, "auto");
    syncActive();

    const onResize = () => centerOn(activeRef.current, "auto");
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [centerOn, syncActive]);

  const go = (direction: 1 | -1) => {
    const target = Math.min(
      Math.max(activeRef.current + direction, 0),
      FEATURED_COUNT - 1,
    );
    centerOn(target, "smooth");
  };

  return (
    <section className="overflow-x-clip bg-background py-14 md:py-20">
      <Wrapper>
        <h2 className="font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
          Gallery
        </h2>
      </Wrapper>

      {/* Full-bleed carousel: featured tiles snap to the center */}
      <div
        ref={scrollerRef}
        onScroll={syncActive}
        style={SIZE_VARS}
        className="mt-8 snap-x snap-mandatory overflow-x-auto scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          className="grid w-max grid-flow-col-dense"
          style={{
            gridAutoColumns: "var(--cell)",
            gridTemplateRows: "repeat(2, var(--cell))",
            columnGap: "var(--col-gap)",
            rowGap: "var(--row-gap)",
          }}
        >
          {IMAGES.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              data-featured={image.featured ? "" : undefined}
              className={`relative overflow-hidden ${
                image.featured ? "col-span-2 row-span-2 snap-center" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  image.featured
                    ? "(min-width: 768px) 26vw, 300px"
                    : "(min-width: 768px) 13vw, 150px"
                }
                className="object-cover"
                priority={index < 8}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => go(-1)}
          disabled={active === 0}
          aria-label="Previous featured image"
          className="hover:bg-transparent hover:text-brand-primary-dark"
        >
          <HomeIcons.ArrowLeft className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => go(1)}
          disabled={active === FEATURED_COUNT - 1}
          aria-label="Next featured image"
          className="hover:bg-transparent hover:text-brand-primary-dark"
        >
          <HomeIcons.ArrowRight className="size-5" />
        </Button>
      </div>
    </section>
  );
}
