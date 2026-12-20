import Wrapper from "./wrapper";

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
      </Wrapper>
    </main>
  );
}
