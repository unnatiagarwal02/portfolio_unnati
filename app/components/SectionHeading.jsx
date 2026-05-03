export default function SectionHeading({ number, eyebrow, title, lead }) {
  return (
    <div className="grid grid-cols-12 gap-8 items-end mb-16 md:mb-20">
      <div className="col-span-12 md:col-span-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-bone-400">
            {number} / {eyebrow}
          </span>
        </div>
      </div>
      <div className="col-span-12 md:col-span-9">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-tight text-bone-50 text-balance">
          {title}
        </h2>
        {lead && (
          <p className="mt-6 text-[15px] md:text-base leading-relaxed text-bone-300 max-w-2xl">
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}
