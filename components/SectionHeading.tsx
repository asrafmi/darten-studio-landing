export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-[clamp(32px,4vw,56px)]">
      <h2 className="m-0 font-display text-[clamp(40px,6.2vw,92px)] leading-[.96] font-semibold tracking-[-0.05em] text-ink [word-spacing:.04em]">
        {title}
        <br />
        <span data-sweep="" className="text-muted">
          {subtitle}
        </span>
      </h2>
    </div>
  );
}
