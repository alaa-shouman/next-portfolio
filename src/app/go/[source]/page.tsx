import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Redirect from "./Redirect";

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

export const metadata: Metadata = { robots: { index: false, follow: true } };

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
