import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { buttonVariants } from "@/src/shared/components/shadcn/button";
import { HomeIcons } from "./icons";

const RATING = 4.5;
const MAX_RATING = 5;
const REVIEW_COUNT = 692;

const FEATURED = {
  text: "Fantastic in every way, with super-friendly service, pristine rooms, delicious food, and even pet-friendly accommodations. Replace this with a real guest review.",
  author: "Guest Name",
  date: "07-31-2023",
};

function Stars({ rating, max = MAX_RATING }: { rating: number; max?: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`Rated ${rating} out of ${max}`}
    >
      {Array.from({ length: max }, (_, i) => {
        // 0 to 100: how much of this star is filled (supports halves)
        const fill = Math.min(Math.max(rating - i, 0), 1) * 100;

        return (
          <span key={i} className="relative inline-block size-6 shrink-0">
            {/* Empty star */}
            <HomeIcons.Star
              fill="none"
              className="absolute inset-0 size-6 text-brand-primary"
            />
            {/* Filled portion, clipped to the fraction */}
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${fill}%` }}
            >
              <HomeIcons.Star className="size-6 max-w-none text-brand-primary" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewsComponent() {
  return (
    <section className="bg-background py-14 md:py-20">
      <Wrapper>
        <div className="relative overflow-hidden bg-card text-card-foreground shadow-[0_8px_30px_rgb(0_0_0/0.08)]">
          <div className="relative grid gap-10 p-8 md:grid-cols-2 md:gap-16 md:p-12">
            {/* Left: rating */}
            <div>
              <h2 className="font-heading text-4xl font-light uppercase tracking-[0.2em] md:text-5xl">
                Reviews
              </h2>

              <div className="mt-4 flex items-center gap-4">
                <Stars rating={RATING} />
                <span className="text-lg font-bold tabular-nums">
                  {RATING}/{MAX_RATING}
                </span>
              </div>

              <p className="mt-5 text-xs text-muted-foreground">
                Based on {REVIEW_COUNT} guest reviews
              </p>
            </div>

            {/* Right: featured review */}
            <div className="md:pt-8">
              <p className="text-right text-xs text-muted-foreground">
                Featured review
              </p>
              <blockquote className="mt-4 text-sm leading-relaxed md:text-base">
                {FEATURED.text}
              </blockquote>

              <p className="mt-6 text-sm">
                <span className="font-bold">{FEATURED.author},</span>{" "}
                <span className="text-muted-foreground">{FEATURED.date}</span>
              </p>

              <Link
                href="/reviews"
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "mt-5 h-10 bg-transparent px-4 text-xs font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background",
                })}
                style={{ border: "1px solid currentColor" }}
              >
                Read All Reviews
              </Link>
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
