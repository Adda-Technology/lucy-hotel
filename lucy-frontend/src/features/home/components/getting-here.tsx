import Link from "next/link";
import Wrapper from "@/src/shared/components/layout/wrapper";
import { buttonVariants } from "@/src/shared/components/shadcn/button";

type GettingHereProps = {
  name?: string;
  addressLines?: string[];
  phone?: string;
  /** Link that opens the exact location in Google Maps */
  mapHref?: string;
  /** The `src` from Google Maps > Share > Embed a map */
  embedSrc?: string;
  parkingHref?: string;
};

const LUCY_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3914.7953548733594!2d39.632854975047074!3d11.128613689042353!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x16470be3b5840a8f%3A0x6b675c4ff8069ce2!2zTHVjeSBIb3RlbCxkZXNpZS_hiInhiLIg4YiG4Ym04YiNIC0g4Yuw4Yi0!5e0!3m2!1sen!2set!4v1797763410736!5m2!1sen!2set";

// Opens the same pin (coordinates taken from the embed above)
const LUCY_MAP_HREF =
  "https://www.google.com/maps/search/?api=1&query=11.128614,39.632855";

export default function GettingHereComponent({
  name = "Lucy Hotel",
  addressLines = ["Dessie, Ethiopia"],
  phone = "+251 00 000 0000",
  mapHref = LUCY_MAP_HREF,
  embedSrc = LUCY_EMBED_SRC,
  parkingHref = "/parking&transportation",
}: GettingHereProps) {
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

              {/* Address links to the exact Google Maps location */}
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block text-sm leading-relaxed transition hover:text-brand-primary-light"
              >
                <p>{name}</p>
                {addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </a>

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
              src={embedSrc}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />

            <a
              href={mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 bg-background px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-foreground shadow-md transition hover:bg-foreground hover:text-background"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
