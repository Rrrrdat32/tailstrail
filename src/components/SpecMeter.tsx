import { petSizes, type PetSize } from "@/data/fieldSpecs";

type MeterProps = { value: number; max: number; label: string; className?: string };

/** Segmented meter used for weight class and durability. */
export default function SpecMeter({ value, max, label, className = "" }: MeterProps) {
  return (
    <span role="img" aria-label={label} className={"flex gap-0.5 " + className}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={"h-2 flex-1 " + (i < value ? "bg-trail" : "bg-line")} />
      ))}
    </span>
  );
}

export function SizeChips({ sizes }: { sizes: PetSize[] }) {
  return (
    <span role="img" aria-label={"Fits sizes " + sizes.join(", ")} className="flex gap-0.5">
      {petSizes.map((s) => {
        const on = sizes.includes(s);
        return (
          <span
            key={s}
            className={
              "flex h-5 min-w-[1.45rem] items-center justify-center px-0.5 font-mono text-[10px] font-semibold " +
              (on ? "bg-forest text-sand" : "bg-sand-deep text-ink-soft/40")
            }
          >
            {s}
          </span>
        );
      })}
    </span>
  );
}
