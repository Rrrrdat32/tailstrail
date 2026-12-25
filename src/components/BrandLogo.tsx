import Image from "next/image";
import { PawIcon } from "./Icons";

type Props = {
  /** light: on white or sand. dark: on forest green (sits on a white chip). mark: paw icon only. */
  variant?: "light" | "dark" | "mark";
  className?: string;
  priority?: boolean;
};

export default function BrandLogo({ variant = "light", className = "", priority = false }: Props) {
  if (variant === "mark") {
    return (
      <span
        className={"relative inline-flex items-center justify-center rounded-2xl bg-forest text-white " + className}
      >
        <PawIcon className="h-3/5 w-3/5" />
        <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-trail" aria-hidden="true" />
        <span className="sr-only">TailsTrail</span>
      </span>
    );
  }

  // The logo file has generous white margins, so it is cropped to the wordmark.
  // The text underneath is the fallback if the image is ever missing.
  const wordmark = (
    <span className="relative block aspect-[7/2] w-full overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-display text-2xl font-black tracking-tight"
      >
        <span className="text-forest">Tails</span>
        <span className="text-trail">Trail</span>
      </span>
      <Image
        src="/images/tailstrail-logo.png"
        alt="TailsTrail"
        fill
        priority={priority}
        sizes="(max-width: 768px) 160px, 240px"
        className="object-cover"
        style={{ objectPosition: "50% 41%" }}
      />
    </span>
  );

  if (variant === "dark") {
    return <span className={"block rounded-2xl bg-white px-3 py-1.5 shadow-sm " + className}>{wordmark}</span>;
  }
  return <span className={"block " + className}>{wordmark}</span>;
}
