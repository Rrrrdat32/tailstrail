import { PawPrint } from "./PetIcons";

type Props = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-butter px-3 py-1 text-xs font-bold uppercase tracking-wide text-coal">
          <PawPrint className="h-3.5 w-3.5 text-trail" /> The small print
        </span>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-coal sm:text-6xl">{title}</h1>
        <p className="mt-3 text-sm text-ink-soft">Last updated {updated}</p>
      </header>
      <div className="legal sticker mt-10 p-6 text-base leading-relaxed text-ink sm:p-10">{children}</div>
    </div>
  );
}
