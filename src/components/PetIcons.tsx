import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function PawPrint(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="16" rx="5" ry="4.2" />
      <circle cx="5.5" cy="10" r="2.2" />
      <circle cx="9.5" cy="6" r="2.3" />
      <circle cx="14.5" cy="6" r="2.3" />
      <circle cx="18.5" cy="10" r="2.2" />
    </svg>
  );
}

export function DogIcon(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 8.5C6.5 6 9 4.5 12 4.5s5.5 1.5 5.5 4V14a5.5 5.5 0 0 1-11 0Z" />
      <path d="M6.5 8.5 3.8 7.6c-.9 2.1-.2 5 2.7 6" />
      <path d="m17.5 8.5 2.7-.9c.9 2.1.2 5-2.7 6" />
      <circle cx="9.7" cy="11" r=".7" fill="currentColor" />
      <circle cx="14.3" cy="11" r=".7" fill="currentColor" />
      <path d="M11 14.2h2L12 15.4Z" fill="currentColor" />
    </svg>
  );
}

export function CatIcon(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5.8 10.5 5.2 4l4.4 3h4.8l4.4-3-.6 6.5" />
      <path d="M5.8 10.5C4.9 16 7.8 19.8 12 19.8s7.1-3.8 6.2-9.3" />
      <circle cx="9.6" cy="12.8" r=".7" fill="currentColor" />
      <circle cx="14.4" cy="12.8" r=".7" fill="currentColor" />
      <path d="M11.2 15.2h1.6l-.8.9Z" fill="currentColor" />
      <path d="M3 14.6l3.4.4M3.3 17.2l3.2-.6M21 14.6l-3.4.4M20.7 17.2l-3.2-.6" />
    </svg>
  );
}

export function MapPinPaw(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10.5" r="2.2" fill="currentColor" />
      <circle cx="9.3" cy="7.6" r=".9" fill="currentColor" />
      <circle cx="12" cy="6.6" r=".9" fill="currentColor" />
      <circle cx="14.7" cy="7.6" r=".9" fill="currentColor" />
    </svg>
  );
}

export function BoneIcon(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M7.5 9.5 14.5 16.5M6 11a2.5 2.5 0 1 1-1.8-4.2A2.5 2.5 0 1 1 8.4 5L16 12.6M18 13a2.5 2.5 0 1 1 1.8 4.2 2.5 2.5 0 1 1-4.2 1.8" />
    </svg>
  );
}
