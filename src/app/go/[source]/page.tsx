import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Redirect from "./Redirect";
import { getCaseStudy } from "@/data/caseStudies";

const destinations: Record<string, string> = {
  cv: "/",
  linkedin: "/work/weel-driver",
  apply: "/",
  case: "/work/weel-driver",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(destinations).map((source) => ({ source }));
}

// Link-preview crawlers read these tags, so a /go/ link previews like its destination.
export async function generateMetadata({ params }: { params: Promise<{ source: string }> }): Promise<Metadata> {
  const { source } = await params;
  const study = getCaseStudy(destinations[source]?.replace("/work/", "") ?? "");
  const robots = { index: false, follow: true };
  if (!study) return { robots };
  const title = `${study.name} case study`;
  return {
    title,
    description: study.tagline,
    robots,
    openGraph: {
      type: "article",
      siteName: "Alaa Shouman Portfolio",
      title,
      description: study.tagline,
      url: `/work/${study.slug}`,
      ...(study.ogImage && { images: [{ url: study.ogImage, width: 1200, height: 630 }] }),
    },
  };
}

export default async function GoPage({ params }: { params: Promise<{ source: string }> }) {
  const { source } = await params;
  const to = destinations[source];
  if (!to) notFound();

  return (
    <main className="flex min-h-screen items-center justify-center text-primary-foreground">
      <Redirect to={to} />
      <Link href={to} className="text-sm text-secondary-foreground underline">
        Continue to the portfolio
      </Link>
    </main>
  );
}
