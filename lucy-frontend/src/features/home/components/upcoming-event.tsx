import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { buttonVariants } from "@/src/shared/components/shadcn/button";
import { HomeIcons } from "./icons";

type EventItem = {
  title: string;
  date: string;
  location: string;
  image: string;
  href: string;
};

const EVENTS: EventItem[] = [
  {
    title: "Christmas Eve BBQ Dinner at the Courtyard",
    date: "Dec 24, 2026 - Dec 25, 2026, 6:00 PM",
    location: "Your Brand Name Courtyard",
    image: "/images/home/events/img1.png",
    href: "/events/christmas-eve-bbq",
  },
];

export default function UpcomingEvent() {
  return (
    <section className="bg-[#0d0d0d] py-14 text-[#f5f2ea] md:py-16">
      {/* Notch clip for the event image (scales with the element) */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden
        focusable="false"
      >
        <defs>
          <clipPath id="event-notch" clipPathUnits="objectBoundingBox">
            <path d="M0,0 L1,0 L1,0.4 Q0.94,0.5 1,0.6 L1,1 L0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Header */}
      <Wrapper className="flex flex-col items-start gap-6 sm:flex-row sm:justify-between">
        <h2 className="font-heading text-3xl font-light uppercase tracking-[0.2em] md:text-5xl">
          Upcoming Hotel Events
        </h2>
        <Link
          href="/events"
          className={buttonVariants({
            variant: "outline",
            className:
              "h-10 shrink-0 bg-transparent px-4 text-xs font-semibold uppercase tracking-widest text-[#f5f2ea] hover:bg-[#f5f2ea] hover:text-[#0d0d0d]",
          })}
          style={{ border: "1px solid #f5f2ea" }}
        >
          View All Events
        </Link>
      </Wrapper>

      {/* Event cards, centered */}
      <Wrapper className="mt-8 space-y-6">
        {EVENTS.map((event) => (
          <article
            key={event.title}
            className="mx-auto grid max-w-4xl bg-card text-card-foreground md:min-h-96 md:grid-cols-[45fr_55fr]"
          >
            {/* Image with notch on its right edge (desktop) */}
            <div className="relative aspect-4/3 w-full md:aspect-auto md:h-full md:[clip-path:url(#event-notch)]">
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(min-width: 768px) 460px, 100vw"
                className="object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-start p-6 md:p-10 md:pt-16">
              <h3 className="font-heading text-2xl font-semibold leading-tight md:text-3xl">
                <Link
                  href={event.href}
                  className="transition hover:text-brand-primary-dark"
                >
                  {event.title}
                </Link>
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <HomeIcons.Calendar className="size-5 shrink-0 text-brand-primary-dark" />
                  <span>{event.date}</span>
                </li>
                <li className="flex items-center gap-3">
                  <HomeIcons.MapPin className="size-5 shrink-0 text-brand-primary-dark" />
                  <span>{event.location}</span>
                </li>
              </ul>
            </div>
          </article>
        ))}
      </Wrapper>
    </section>
  );
}
