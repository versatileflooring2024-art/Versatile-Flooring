"use client";

import { useEffect, useState } from "react";

export function BlackFridayBadge({ seed }: { seed: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hash = Array.from(seed).reduce((sum, char) => sum + char.charCodeAt(0), 0);
    setShow((Math.random() + hash / 10000) % 1 < 0.25);
  }, [seed]);

  if (!show) return null;

  return (
    <img
      src="/images/roundel_BF_specials_26_1.png"
      alt="Black Friday Special"
      title="Black Friday Special"
      className="bf-roundel"
    />
  );
}
