import type { CSSProperties } from "react";
import { getFlavor, type FlavorId } from "@/lib/products";

interface CssJarProps {
  flavor: FlavorId;
  width?: string;
  className?: string;
}

export default function CssJar({ flavor, width = "230px", className = "" }: CssJarProps) {
  const f = getFlavor(flavor);
  const style = {
    "--jar-w": width,
    "--sauce": f.sauceColor,
    "--sauce-deep": f.sauceDark,
    "--jar-accent": f.accent,
  } as CSSProperties;

  return (
    <div className={`css-jar ${className}`} style={style} aria-hidden="true">
      <div className="jar-shadow" />
      <div className="jar-body" />
      <div className="jar-neck" />

      <div className="jar-label">
        <div className="label-top">
          <span>SMALL BATCH</span>
          <span>NO. {f.number}</span>
        </div>
        <div className="label-brand font-display">BRASA</div>
        <div className="label-rule" />
        <div className="label-name font-display">
          {f.label.map((line, index) => (
            <span key={line} className={index === 1 ? "label-main" : "label-sub"}>
              {line}
            </span>
          ))}
        </div>
        <div className="label-bottom">
          <span>9.5 FL OZ</span>
          <span>{f.heat}/5 HEAT</span>
        </div>
      </div>

      <div className="jar-gloss" />
      <div className="jar-lid">
        <div className="jar-lid-shine" />
      </div>
      <div className="jar-seal" />
    </div>
  );
}
