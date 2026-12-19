import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { buttonVariants } from "@/src/shared/components/shadcn/button";
import { HomeIcons } from "./icons"; 

type Place = { name: string; distance: string; href: string; image: string };

const PLACES: Place[] = [
  {
    name: "National Museum",
    distance: "0.03 Miles away",
    href: "/things-to-do/national-museum",
    image: "/images/home/things-to-do/img1.png",
  },
  {
    name: "Friendship Park",
    distance: "1.06 Miles away",
    href: "/things-to-do/friendship-park",
    image: "/images/home/things-to-do/img2.png",
  },
  {
    name: "Holy Trinity Church",
    distance: "2.2 Miles away",
    href: "/things-to-do/holy-trinity-church",
    image: "/images/home/things-to-do/img3.png",
  },
  {
    name: "Unity Park",
    distance: "0.85 Miles away",
    href: "/things-to-do/unity-park",
    image: "/images/home/things-to-do/img4.png",
  },
];

export default function ThingsToDoComponent() {
  return (
    <section className="relative overflow-hidden bg-background py-14 md:py-20">
      {/* Decorative star behind the left column (concave four-point star) */}
      <svg
        aria-hidden
        focusable="false"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -left-40 top-0 hidden h-full w-136 fill-secondary md:block"
      >
        <path d="M50,0 Q58,42 100,50 Q58,58 50,100 Q42,58 0,50 Q42,42 50,0 Z" />
      </svg>

      <Wrapper className="relative z-10 grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-24">
        {/* Left: intro */}
        <div className="max-w-md">
          <h2 className="font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
            Things to do
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            The local tourist sites are located a short distance from us.
            Replace this with a short description of the museums, parks and
            landmarks nearby, and why guests should visit them.
          </p>
          <Link
            href="/things-to-do"
            className={buttonVariants({
              variant: "outline",
              className:
                "mt-8 h-10 bg-transparent px-4 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
            })}
            style={{ border: "1px solid currentColor" }}
          >
            Explore All
          </Link>
        </div>

        {/* Right: places */}
        <ul>
          {PLACES.map((place, i) => (
            <li
              key={place.name}
              className={`flex items-center justify-between gap-6 py-8 first:pt-0 ${
                i < PLACES.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-2xl font-semibold text-foreground">
                  {place.name}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {place.distance}
                </p>
                <Link
                  href={place.href}
                  className="group mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-foreground transition hover:text-brand-primary-dark"
                >
                  See Details
                  <HomeIcons.ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="relative aspect-4/3 w-28 shrink-0 overflow-hidden sm:w-40">
                <Image
                  src={place.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 160px, 112px"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      </Wrapper>
    </section>
  );
}
