import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function LeashIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="6" cy="6" r="2.5" />
      <path d="M8 8c3 3 2 7 6 9s5-1 6-3" />
      <path d="M18 12l2.5 2-2.5 2" />
    </Stroke>
  );
}

export function DropIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.5 6.5 11a6 6 0 1 0 11 0z" />
      <path d="M9.5 14a2.6 2.6 0 0 0 2.5 2.5" />
    </Stroke>
  );
}

export function SeatIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M7 3.5h5l1 9H6z" />
      <path d="M6 12.5h11l1.5 5H5z" />
      <path d="M7 17.5V21M17 17.5V21" />
    </Stroke>
  );
}

export function TowelIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M5 4h14v4H5z" />
      <path d="M7 8v12h10V8" />
      <path d="M7 15h10" />
    </Stroke>
  );
}

export function SwapIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 8h13l-3-3M20 16H7l3 3" />
    </Stroke>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M15 5l-7 7 7 7" />
    </Stroke>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M9 5l7 7-7 7" />
    </Stroke>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z" />
    </Stroke>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 5v14M5 12h14" />
    </Stroke>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </Stroke>
  );
}
