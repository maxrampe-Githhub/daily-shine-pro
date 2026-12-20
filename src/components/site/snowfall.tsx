import { useState, type CSSProperties } from "react";
import { Pause, Play, Snowflake } from "lucide-react";

export function Snowfall() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        data-testid="snowfall"
        className="holiday-snow"
        data-paused={paused}
      >
        {Array.from({ length: 32 }, (_, i) => (
          <span
            key={i}
            className="holiday-snowflake"
            style={{
              "--snow-left": `${(i * 37 + 7) % 100}%`,
              "--snow-size": `${2 + (i % 3)}px`,
              "--snow-duration": `${18 + (i % 9) * 2}s`,
              "--snow-delay": `${-((i * 7) % 34)}s`,
              "--snow-drift": `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 5) * 8)}px`,
            } as CSSProperties}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Resume snowfall" : "Pause snowfall"}
        className="holiday-snow-control fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-sm border border-border bg-background/95 px-3 py-2 font-mono text-[9px] uppercase tracking-widest text-muted-foreground shadow-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Snowflake className="size-3" aria-hidden="true" />
        Snow
        {paused ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
      </button>
    </>
  );
}