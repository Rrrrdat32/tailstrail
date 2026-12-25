import { PawPrint } from "./PetIcons";

type Props = { label?: string; tone?: "forest" | "orange"; className?: string };

/** A little trail of paw prints between sections. */
export default function PawDivider({ label, tone = "forest", className = "" }: Props) {
  const track = tone === "orange" ? "paw-track-orange" : "paw-track";
  return (
    <div className={"mx-auto flex max-w-site items-center gap-4 px-4 sm:px-6 lg:px-8 " + className} aria-hidden={label ? undefined : true}>
      <span className={track + " h-6 flex-1"} />
      {label ? (
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-coal bg-butter px-4 py-1.5 font-display text-sm font-semibold text-coal">
          <PawPrint className="h-4 w-4 text-trail" />
          {label}
        </span>
      ) : (
        <PawPrint className={"h-6 w-6 " + (tone === "orange" ? "text-trail" : "text-forest")} />
      )}
      <span className={track + " h-6 flex-1"} />
    </div>
  );
}
