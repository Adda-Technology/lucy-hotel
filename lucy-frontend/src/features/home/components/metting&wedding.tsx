import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { HomeIcons } from "./icons";

type Feature = {
  title: string;
  description: string;
  image: string;
  href: string;
};

const FEATURES: Feature[] = [
  {
    title: "Meetings & Events",
    description:
      "We are expert planners for all occasions. Our flexible, contemporary meeting and event spaces include a ground floor ballroom and a large terrace, all equipped with modern technology and integrated audiovisual equipment. Replace this with your own description.",
    image: "/images/home/meetings-weddings/img1.png",
    href: "/meetings&events",
  },
  {
    title: "Weddings & Celebrations",
    description:
      "Our event space is beautifully appointed and complemented by outdoor space. Take advantage of the landscaped gardens for memorable photos of your wedding day. Replace this with your own description.",
    image: "/images/home/meetings-weddings/img2.png",
    href: "/weddings&celebrations",
  },
];

/* ---------- Decorative stars (generated lattice) ---------- */

const COLS = 10;
const ROWS = 8;
const STEP = 44;
const VB_W = COLS * STEP;
const VB_H = ROWS * STEP;

// deterministic pseudo-random number per cell, so SSR and client match
const hash = (c: number, r: number) =>
  (Math.imul(c + 1, 73856093) ^ Math.imul(r + 1, 19349663)) >>> 0;

// concave four-point star centered on (x, y)
const starPath = (x: number, y: number, r: number) =>
  `M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z`;

const STARS: { x: number; y: number; r: number }[] = [];
const DOTS: { x: number; y: number }[] = [];

for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const h = hash(c, r);
    const roll = h % 100;
    const size = 9 + ((h >>> 8) % 7); // star radius 9-15

    // stagger every other row for a diamond lattice
    const x = c * STEP + (r % 2 ? STEP / 2 : 0);
    const y = r * STEP + 20;

    // density falls off with distance from the corner
    const d = (c / COLS + r / ROWS) / 2;
    const starChance = 70 * (1 - d * 0.85);
    const dotChance = starChance + 28;

    if (roll < starChance) STARS.push({ x, y, r: size });
    else if (roll < dotChance) DOTS.push({ x, y });
  }
}

function StarsDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={`pointer-events-none absolute text-brand-primary/20 ${className}`}
      style={{
        // fade out toward the section's center
        maskImage:
          "radial-gradient(ellipse at top left, black 30%, transparent 85%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at top left, black 30%, transparent 85%)",
      }}
    >
      {STARS.map(({ x, y, r }) => (
        <path key={`s-${x}-${y}`} d={starPath(x, y, r)} fill="currentColor" />
      ))}
      {DOTS.map(({ x, y }) => (
        <circle key={`d-${x}-${y}`} cx={x} cy={y} r={2} fill="currentColor" />
      ))}
    </svg>
  );
}

export default function MettingAndWeddingComponent() {
  return (
    <section className="relative overflow-hidden bg-background py-14 md:py-20">
      {/* Decorative stars: top-left and bottom-right (rotated copy) */}
      <StarsDecor className="left-0 top-0 w-56 md:w-96" />
      <StarsDecor className="bottom-0 right-0 w-56 rotate-180 md:w-96" />

      <h2 className="relative z-10 text-center font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
        Meetings &amp; Weddings
      </h2>

      <Wrapper className="relative z-10 mt-12 space-y-12 md:mt-16 md:space-y-20">
        {FEATURES.map((feature, i) => {
          const imageFirst = i % 2 === 1;

          return (
            <article
              key={feature.title}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
            >
              {/* Text */}
              <div
                className={`max-w-md ${
                  imageFirst
                    ? "md:order-2 md:justify-self-start md:pl-8"
                    : "md:justify-self-end md:pr-8"
                }`}
              >
                <h3 className="font-heading text-2xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {feature.description}
                </p>
                <Link
                  href={feature.href}
                  className="group mt-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-foreground transition hover:text-brand-primary-dark"
                >
                  View Details
                  <HomeIcons.ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Image */}
              <div
                className={`relative aspect-4/3 w-full ${
                  imageFirst ? "md:order-1" : ""
                }`}
              >
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover"
                />
              </div>
            </article>
          );
        })}
      </Wrapper>
    </section>
  );
}
