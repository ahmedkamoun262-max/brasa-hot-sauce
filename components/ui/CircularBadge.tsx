"use client";

import { useId, type ReactNode } from "react";

interface CircularBadgeProps {
  text: string;
  size?: number;
  className?: string;
  children?: ReactNode;
}

export default function CircularBadge({
  text,
  size = 132,
  className = "",
  children,
}: CircularBadgeProps) {
  const rawId = useId();
  const pathId = `badge-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  // Fit the ring text to the 458-unit circumference instead of letting long strings clip.
  const fontSize = Math.min(15, 420 / (Math.max(1, text.length) * 0.95));
  const letterSpacing = fontSize * 0.3;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -73,0 a 73,73 0 1,1 146,0 a 73,73 0 1,1 -146,0"
          />
        </defs>
        <text
          className="fill-current font-sans"
          style={{ fontSize, fontWeight: 700, letterSpacing: `${letterSpacing}px` }}
        >
          <textPath href={`#${pathId}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      {children ? <div className="absolute inset-0 flex items-center justify-center">{children}</div> : null}
    </div>
  );
}
