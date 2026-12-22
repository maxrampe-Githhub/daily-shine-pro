import { useState } from "react";
import { Gift } from "lucide-react";

export function ChristmasGift() {
  const [opened, setOpened] = useState(0);

  return (
    <div className="mt-7 flex min-h-16 items-center gap-4">
      <button
        type="button"
        aria-label="Open Christmas present"
        onClick={() => setOpened((value) => value + 1)}
        className="grid size-12 shrink-0 place-items-center rounded-sm border border-holiday-red/50 bg-background/80 text-holiday-red transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-holiday-red"
      >
        <Gift className="size-7" aria-hidden="true" />
      </button>
      <div role="status" aria-live="polite">
        {opened > 0 && (
          <p key={opened} className="christmas-greeting rounded-sm border border-holiday-red/50 bg-background/95 px-4 py-3 text-lg font-bold text-holiday-red">
            Merry Christmas!
          </p>
        )}
      </div>
    </div>
  );
}