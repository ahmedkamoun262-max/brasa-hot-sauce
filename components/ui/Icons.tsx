import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowUpRight({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDown({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </svg>
  );
}

export function Plus({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Minus({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function Close({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Check({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="m4.5 12.5 5 5L20 7" />
    </svg>
  );
}

export function BagIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function CubeIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </svg>
  );
}

export function FlameIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M13.6 1.8c.4 3.2-.8 5-2.6 6.8-1.6 1.6-3.4 3.3-3.4 6.3A5.7 5.7 0 0 0 13.4 20c3.3 0 5.8-2.6 5.8-5.9 0-2.3-1.2-4-2.3-5.4-.3 1.3-1 2.2-2 2.8.4-3.2-.3-7-1.3-9.7Z" />
      <path d="M9.9 21.8c-2.4-.6-4-2.4-4.4-4.7-.2-1.3 0-2.5.6-3.7.3 1.1 1 2 1.9 2.7.2-1.1.7-2.1 1.4-3 .1 2 .1 3.5.7 5 .5 1.4 1.1 2.5-.2 3.7Z" opacity=".7" />
    </svg>
  );
}

export function Sparkle({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M12 1.5c.8 5.5 3.9 8.7 9.5 9.5v1c-5.6.8-8.7 4-9.5 9.5h-1c-.8-5.5-3.9-8.7-9.5-9.5v-1C7.1 10.2 10.2 7 11 1.5h1Z" />
    </svg>
  );
}
