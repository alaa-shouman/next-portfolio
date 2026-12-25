import About from "@/sections/about";
import Featured from "@/sections/featured";
import Footer from "@/sections/footer";
import Landing from "@/sections/landing";
import RippleShell from "@/components/visualEffects/RippleShell";
import type { PortfolioContent } from "@/types/content";

export default function HomeClient({ content }: { content: PortfolioContent }) {
  return (
    <RippleShell>
      <div className="p-10 w-full">
        <Landing home={content.home} site={content.site} />
        <Featured heading={content.home.featuredHeading} projects={content.projects} />
        <About content={content} />
        <Footer site={content.site} />
      </div>
    </RippleShell>
  );
}
