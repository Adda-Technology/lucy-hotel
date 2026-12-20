import Wrapper from "./wrapper";
import { LayoutIcons } from "./icons";

export default function InfoPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="bg-background pb-20 pt-28 md:pt-36">
      <Wrapper>
        <h1 className="font-heading text-3xl font-light uppercase tracking-[0.15em] text-foreground md:text-5xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="mt-12 flex flex-col items-center gap-4 text-center text-muted-foreground">
          <LayoutIcons.UnderConstruction
            size={88}
            className="shrink-0 text-brand-primary-dark"
          />
          <div className="space-y-1">
            <p className="text-sm font-medium uppercase tracking-[0.12em]">
              Under construction
            </p>
            <p className="text-xs uppercase tracking-[0.12em]">Coming soon</p>
          </div>
        </div>
      </Wrapper>
    </main>
  );
}
