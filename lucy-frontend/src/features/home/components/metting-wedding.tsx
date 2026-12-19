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
    href: "/meetings-events",
  },
  {
    title: "Weddings & Celebrations",
    description:
      "Our event space is beautifully appointed and complemented by outdoor space. Take advantage of the landscaped gardens for memorable photos of your wedding day. Replace this with your own description.",
    image: "/images/home/meetings-weddings/img2.png",
    href: "/weddings-celebrations",
  },
];

export default function MettingAndWeddingComponent() {
  return (
    <section className="relative overflow-hidden bg-background py-14 md:py-20">
      {/* Decorative four-point star on the right */}
      <svg
        aria-hidden
        focusable="false"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -right-40 top-0 z-0 hidden h-full w-192 fill-secondary md:block"
      >
        <path d="M50,0 Q58,42 100,50 Q58,58 50,100 Q42,58 0,50 Q42,42 50,0 Z" />
      </svg>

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
