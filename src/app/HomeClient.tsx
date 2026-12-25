"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import About from "@/sections/about";
import Featured from "@/sections/featured";
import Footer from "@/sections/footer";
import Landing from "@/sections/landing";
import type { PortfolioContent } from "@/types/content";

const WaterWaveWrapper = dynamic(
  () =>
    import("@/components/visualEffects/waterWave").then((mod) => ({
      default: mod.WaterWaveWrapper,
    })),
  { ssr: false },
);

export default function HomeClient({ content }: { content: PortfolioContent }) {
  const [rippleEnabled, setRippleEnabled] = useState(false);

  // Decided once: toggling it later swaps the root tree and remounts the whole page.
  useEffect(() => {
    const mobile =
      window.innerWidth < 768 ||
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRippleEnabled(!mobile && !reducedMotion);
  }, []);

  const body = (
    <div className="p-10 w-full">
      <Landing home={content.home} site={content.site} />
      <Featured heading={content.home.featuredHeading} projects={content.projects} />
      <About content={content} />
      <Footer site={content.site} />
    </div>
  );

  // The ripple wrapper is client-only (ssr: false), so it must never be the first render or the server HTML is empty.
  if (!rippleEnabled) {
    return body;
  }

  return (
    <WaterWaveWrapper imageUrl="" dropRadius="3" perturbance="3" resolution="512">
      {() => body}
    </WaterWaveWrapper>
  );
}
