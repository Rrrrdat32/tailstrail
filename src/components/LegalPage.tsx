type Props = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <p className="stencil text-trail-deep">Trail office</p>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-6xl">{title}</h1>
          <p className="stencil mt-4 text-ink-soft">Last updated {updated}</p>
        </header>
        <div className="legal border-2 border-coal bg-paper p-6 text-base leading-relaxed text-ink sm:p-10 lg:col-span-8">{children}</div>
      </div>
    </div>
  );
}
