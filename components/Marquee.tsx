import { Sparkle } from "./ui/Icons";

interface MarqueeProps {
  items: string[];
  className?: string;
  speed?: "normal" | "fast";
}

export default function Marquee({ items, className = "", speed = "normal" }: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div className={`relative flex w-full overflow-hidden ${className}`} aria-hidden="true">
      <div
        className={`flex w-max shrink-0 items-center hover:[animation-play-state:paused] ${
          speed === "fast" ? "animate-marquee-fast" : "animate-marquee"
        }`}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, index) => (
              <span key={`${half}-${index}`} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-4 font-display text-[clamp(2rem,4.6vw,4.6rem)] uppercase leading-[1.1] tracking-[0.01em] sm:px-6">
                  {item}
                </span>
                <Sparkle className="h-5 w-5 shrink-0 text-ember sm:h-7 sm:w-7" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
