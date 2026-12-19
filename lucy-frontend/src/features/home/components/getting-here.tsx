import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { buttonVariants } from "@/src/shared/components/shadcn/button";

type GettingHereProps = {
  name?: string;
  addressLines?: string[];
  phone?: string;
  mapQuery?: string;
  zoom?: number;
  parkingHref?: string;
};

export default function GettingHereComponent({
  name = "Your Brand Name",
  addressLines = ["Street or Square", "City, Country"],
  phone = "+251 00 000 0000",
  mapQuery = "Meskel Square, Addis Ababa, Ethiopia",
  zoom = 15,
  parkingHref = "/parking-transportation",
}: GettingHereProps) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery,
  )}&z=${zoom}&output=embed`;

  return (
    <section className="bg-muted py-14 md:py-20">
      <Wrapper>
        <div className="grid overflow-hidden md:h-141 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* Info panel */}
          <div className="flex flex-col justify-between gap-10 bg-primary p-8 text-[#f5f2ea] md:p-11">
            <div>
              <h2 className="font-heading text-4xl font-light uppercase leading-tight tracking-[0.2em] md:text-5xl">
                Getting
                <br />
                Here
              </h2>

              <div className="mt-8 text-sm leading-relaxed">
                <p>{name}</p>
                {addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="mt-8 inline-block text-sm transition hover:text-brand-primary-light"
              >
                {phone}
              </a>
            </div>

            <Link
              href={parkingHref}
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-11 w-full rounded-none border bg-transparent px-4 text-xs font-semibold uppercase tracking-widest text-[#f5f2ea] hover:bg-[#f5f2ea] hover:text-[#0d0d0d]",
              })}
              style={{ border: "1px solid #f5f2ea" }}
            >
              Parking &amp; Transportation
            </Link>
          </div>

          {/* Map */}
          <div className="relative h-90 md:h-full">
            <iframe
              title={`Map showing ${name}`}
              src={mapSrc}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
