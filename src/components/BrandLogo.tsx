import Image from "next/image";

type Props = {
  /** default: light surfaces (sand, paper, orange). reverse: forest and coal surfaces. */
  variant?: "default" | "reverse";
  className?: string;
  priority?: boolean;
};

// Both files are transparent PNGs cropped tight to the wordmark (1000x293), so they sit
// on any surface without a box behind them.
export default function BrandLogo({ variant = "default", className = "", priority = false }: Props) {
  return (
    <Image
      src={variant === "reverse" ? "/images/tailstrail-logo-reverse.png" : "/images/tailstrail-logo.png"}
      alt="TailsTrail"
      width={1000}
      height={293}
      priority={priority}
      sizes="(max-width: 640px) 150px, 220px"
      className={"block h-auto select-none " + className}
    />
  );
}
