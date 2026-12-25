type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
};

export default function SectionHeading({ eyebrow, title, intro, className = "" }: Props) {
  return (
    <div className={"max-w-2xl " + className}>
      {eyebrow && <p className="text-sm font-extrabold uppercase tracking-wider text-trail">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-forest sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}
