"use client";

import { useEffect, useState } from "react";

export function SaleBadge({ seed }: { seed: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hash = Array.from(seed).reduce((sum, char) => sum + char.charCodeAt(0), 0);
    setShow((Math.random() + hash / 10000) % 1 < 0.25);
  }, [seed]);

  if (!show) return null;

  return (
    <span
      aria-label="End of Season Sale"
      title="End of Season Sale"
      className="absolute left-2 top-2 z-10 inline-flex max-w-[calc(100%-1rem)] flex-col bg-[#8A6A3E] px-3 py-2 text-center text-white shadow-md"
    >
      <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.12em]">
        End of Season
      </span>
      <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wide">
        Sale
      </span>
    </span>
  );
}
