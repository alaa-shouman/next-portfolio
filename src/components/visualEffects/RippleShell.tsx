"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";

const WaterWaveWrapper = dynamic(
  () => import("@/components/visualEffects/waterWave").then((mod) => ({ default: mod.WaterWaveWrapper })),
  { ssr: false },
);

const RippleShell = ({ children }: { children: ReactNode }) => {
  const [enabled, setEnabled] = useState(false);

  // Decided once: toggling later swaps the root tree and remounts the whole page.
  useEffect(() => {
    const mobile =
      window.innerWidth < 768 ||
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!mobile && !reducedMotion);
  }, []);

  // The wrapper is client-only (ssr: false), so it must never be the first render or the server HTML is empty.
  if (!enabled) return <>{children}</>;

  return (
    <WaterWaveWrapper imageUrl="" dropRadius="3" perturbance="3" resolution="2048">
      {() => children}
    </WaterWaveWrapper>
  );
};

export default RippleShell;
