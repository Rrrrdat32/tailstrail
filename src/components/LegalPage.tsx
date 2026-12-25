type Props = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-extrabold uppercase tracking-wider text-trail">TailsTrail</p>
      <h1 className="mt-2 font-display text-4xl font-black tracking-tight text-forest sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-ink-soft">Last updated {updated}</p>
      <div className="legal mt-8 rounded-3xl bg-white p-6 text-base leading-relaxed text-ink shadow-card ring-1 ring-forest/5 sm:p-10">
        {children}
      </div>
    </div>
  );
}
