import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function PawIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="5.6" cy="10" r="2.1" />
      <circle cx="9.4" cy="5.6" r="2.2" />
      <circle cx="14.6" cy="5.6" r="2.2" />
      <circle cx="18.4" cy="10" r="2.1" />
      <path d="M12 11.4c-3.1 0-5.7 3.3-5.7 5.8 0 1.7 1.3 2.5 2.7 2.5 1.1 0 2-.6 3-.6s1.9.6 3 .6c1.4 0 2.7-.8 2.7-2.5 0-2.5-2.6-5.8-5.7-5.8z" />
    </svg>
  );
}

export function TrailIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M2.5 19.5 9 9.5l4 5.5 2.5-3.5 6 8" />
      <path d="M7.5 12 9 9.5l1.6 2.2" />
      <circle cx="17.5" cy="5.5" r="1.8" />
    </Stroke>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M8.5 20v-3.5c0-1.4 1.6-2.5 3.5-2.5s3.5 1.1 3.5 2.5V20" />
    </Stroke>
  );
}

export function BallIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M5 7.5c3 2.2 3 6.8 0 9" />
      <path d="M19 7.5c-3 2.2-3 6.8 0 9" />
    </Stroke>
  );
}

export function BrushIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="9" y="3.5" width="11.5" height="6" rx="2" />
      <path d="M11 9.5v3M14.5 9.5v3M18 9.5v3" />
      <path d="M9 6.5H6.5a2 2 0 0 0-2 2V20" />
    </Stroke>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M3.5 5.5h6a2.5 2.5 0 0 1 2.5 2.5v12a2 2 0 0 0-2-2H3.5z" />
      <path d="M20.5 5.5h-6A2.5 2.5 0 0 0 12 8v12a2 2 0 0 1 2-2h6.5z" />
    </Stroke>
  );
}

export function CarIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 16.5V12l2-5h12l2 5v4.5" />
      <path d="M3 16.5h18" />
      <circle cx="7.5" cy="17.5" r="1.8" />
      <circle cx="16.5" cy="17.5" r="1.8" />
    </Stroke>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </Stroke>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </Stroke>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Stroke>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </Stroke>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Stroke>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Stroke>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Stroke>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.5 19 6v5.5c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </Stroke>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </Stroke>
  );
}

const categoryIcons = {
  "walking-travel": TrailIcon,
  "home-comfort": HomeIcon,
  "training-play": BallIcon,
  "grooming-care": BrushIcon,
  "editorial-guides": BookIcon,
} as const;

export function CategoryIcon({ slug, ...props }: IconProps & { slug: string }) {
  const Icon = categoryIcons[slug as keyof typeof categoryIcons] ?? PawIcon;
  return <Icon {...props} />;
}
