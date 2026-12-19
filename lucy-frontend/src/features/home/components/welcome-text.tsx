import Image from "next/image";
import Wrapper from "@/src/shared/components/layout/wrapper";

const CLIP_PATHS = {
  // Tall window with a rounded top
  arch: "M0,1 L0,0.5 C0,0.22 0.22,0 0.5,0 C0.78,0 1,0.22 1,0.5 L1,1 Z",
  // Leaf: two opposite rounded corners, two sharp ones
  leaf: "M0,1 C0,0.45 0.45,0 1,0 C1,0.55 0.55,1 0,1 Z",
  // Soft diamond with only slightly concave sides
  softDiamond:
    "M0.5,0 Q0.72,0.28 1,0.5 Q0.72,0.72 0.5,1 Q0.28,0.72 0,0.5 Q0.28,0.28 0.5,0 Z",
  // Octagon with cut corners
  octagon: "M0.3,0 L0.7,0 L1,0.3 L1,0.7 L0.7,1 L0.3,1 L0,0.7 L0,0.3 Z",
  // Circle
  circle: "M0.5,0 A0.5,0.5 0 1,1 0.5,1 A0.5,0.5 0 1,1 0.5,0 Z",
} as const;

type Shape = keyof typeof CLIP_PATHS;

type WelcomeTextProps = {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  shape?: Shape;
};

export default function WelcomeTextComponent({
  title = "Welcome to Your Brand Name",
  description = "Replace this with a short introduction: where you are located, what you offer, and what makes the place worth visiting. Two to four sentences is enough to match the reference.",
  image = "/images/home/welcome/welcome-text.png",
  imageAlt = "Welcome",
  shape = "arch",
}: WelcomeTextProps) {
  const clipId = `welcome-clip-${shape}`;

  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24">
      <Wrapper className="relative z-10 grid items-center gap-12 md:grid-cols-[1fr_1.3fr] md:gap-8">
        {/* Text */}
        <div className="max-w-md">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-wide text-foreground md:text-4xl">
            {title}
          </h2>
          <div className="mt-3 h-0.5 w-12 bg-brand-primary" />
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        </div>

        {/* Clipped image */}
        <div className="flex justify-center md:justify-end">
          <svg
            width="0"
            height="0"
            className="absolute"
            aria-hidden
            focusable="false"
          >
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path d={CLIP_PATHS[shape]} />
              </clipPath>
            </defs>
          </svg>

          <div
            className="relative aspect-square w-full max-w-180"
            style={{ clipPath: `url(#${clipId})` }}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
