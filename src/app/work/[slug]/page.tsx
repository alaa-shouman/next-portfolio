import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { caseStudies, getCaseStudy, type CaseStudySection } from "@/data/caseStudies";
import { SITE_URL } from "@/sanity/metadata";
import CaseVideo from "@/components/case-study/CaseVideo";
import DriverArchitecture from "@/components/case-study/DriverArchitecture";
import RippleShell from "@/components/visualEffects/RippleShell";
import ShinyText from "@/components/visualEffects/Shiny";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.name} case study`;
  const url = `${SITE_URL}/work/${study.slug}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    // Nested openGraph replaces the layout's whole object, so siteName/locale must be set again here.
    openGraph: {
      type: "article",
      siteName: "Alaa Shouman Portfolio",
      locale: "en_US",
      title,
      description: study.tagline,
      url,
      images: [{ url: study.ogImage, width: 1200, height: 630, alt: `${study.name} case study` }],
    },
    twitter: { card: "summary_large_image", title, description: study.tagline, images: [study.ogImage] },
  };
}

const Section = ({ heading, children }: { heading: string; children: React.ReactNode }) => (
  <section className="reveal grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
    <h2 className="font-oswald text-2xl font-normal md:text-3xl">{heading}</h2>
    <div className="min-w-0 space-y-4 leading-relaxed text-primary-foreground/80">{children}</div>
  </section>
);

const Bullets = ({ points, accent }: { points: string[]; accent: string }) => (
  <ul className="space-y-3">
    {points.map((point) => (
      <li key={point} className="flex gap-3">
        <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
        <span>{point}</span>
      </li>
    ))}
  </ul>
);

const TextSection = ({ section, accent }: { section: CaseStudySection; accent: string }) => (
  <Section heading={section.heading}>
    {section.body && <p>{section.body}</p>}
    {section.points && <Bullets points={section.points} accent={accent} />}
  </Section>
);

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  const oddStats = study.stats.length % 2 === 1;
  const [firstWord, ...restWords] = study.name.split(" ");

  return (
    <RippleShell>
    <main className="relative min-h-screen text-primary-foreground">
      <div className="mx-auto max-w-5xl px-6 pt-10 pb-24 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-secondary-foreground transition-colors hover:text-primary-foreground"
        >
          <FaArrowLeft className="h-3 w-3" />
          Back to portfolio
        </Link>

        <header className="mt-10">
          <p className="intro-up text-xs uppercase tracking-[0.25em]">
            <ShinyText text="Case study" speed={3} />
          </p>
          <h1 className="intro-up-2 mt-3 font-oswald text-[17vw] leading-[90%] md:text-[9vw] lg:text-[8rem]">
            <span className="font-normal">{firstWord}</span>{" "}
            <span className="font-light italic" style={{ color: study.accent }}>
              {restWords.join(" ")}
            </span>
          </h1>
          <p className="intro-up-3 mt-6 max-w-3xl text-xl text-balance text-primary-foreground/80 md:text-2xl">{study.tagline}</p>
        </header>

        <div className="intro-up-3 mt-10 overflow-hidden rounded-2xl border border-border bg-secondary-background">
          <CaseVideo src={study.video} poster={study.poster} label={study.name} />
        </div>

        <dl className="reveal mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {study.facts.map((fact) => (
            <div key={fact.label} className="rounded-xl bg-primary-background px-4 py-3">
              <dt className="text-xs uppercase tracking-wider text-secondary-foreground">{fact.label}</dt>
              <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="reveal mt-12 max-w-3xl text-lg leading-relaxed text-primary-foreground/85">{study.summary}</p>

        {study.stats.length > 0 && (
          <section aria-label="Results" className="reveal mt-12">
            <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border ${study.stats.length % 4 === 0 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
              {study.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`bg-[var(--color-page)] p-6 ${oddStats && i === study.stats.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
                >
                  <p className="text-3xl font-semibold md:text-4xl" style={{ color: study.accent }}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-secondary-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
            {study.statsNote && <p className="mt-3 text-xs text-secondary-foreground">{study.statsNote}</p>}
          </section>
        )}

        <div className="mt-16 space-y-14">
          {study.intro.map((section) => (
            <TextSection key={section.heading} section={section} accent={study.accent} />
          ))}

          {study.showDiagram && (
            <Section heading="How it fits together">
              <p>
                Drivers talk to one API over WebSockets. Every status change goes through a single pipeline before it is
                stored and sent to customers, and money leaves only through an audited job.
              </p>
              <DriverArchitecture accent={study.accent} />
            </Section>
          )}

          <section aria-labelledby="decisions-heading">
            <h2 id="decisions-heading" className="reveal font-oswald text-5xl font-normal md:text-7xl">
              Key decisions
            </h2>
            <div className="mt-8 space-y-8">
              {study.decisions.map((decision, i) => (
                <article key={decision.title} className="reveal rounded-2xl border border-border bg-secondary-background p-6 md:p-8">
                  <p className="font-coda text-sm" style={{ color: study.accent }}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{decision.title}</h3>
                  <dl className="mt-5 grid gap-5 text-primary-foreground/80 md:grid-cols-2">
                    {(
                      [
                        ["Problem", decision.problem],
                        ["Options", decision.options],
                        ["Choice", decision.choice],
                        ["Result", decision.result],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label}>
                        <dt className="text-xs uppercase tracking-wider text-secondary-foreground">{label}</dt>
                        <dd className="mt-1 leading-relaxed">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </section>

          {study.incident && <TextSection section={study.incident} accent={study.accent} />}
        </div>

        <section aria-labelledby="screens-heading" className="mt-20">
          <h2 id="screens-heading" className="reveal font-oswald text-5xl font-normal md:text-7xl">
            Screens
          </h2>
          <div className="-mx-6 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {study.shots.map((shot) => (
              <figure key={shot.src} className="reveal w-[62%] shrink-0 snap-center sm:w-[40%] md:w-auto">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={552}
                  height={1200}
                  sizes="(max-width: 640px) 62vw, (max-width: 768px) 40vw, 300px"
                  className="h-auto w-full rounded-2xl"
                />
                <figcaption aria-hidden className="mt-2 text-xs text-secondary-foreground">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="mt-16">
          <Section heading="Stack">
            <ul className="flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <li key={tech} className="rounded-full bg-primary-background px-3 py-1 text-sm text-primary-foreground/80">
                  {tech}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <div className="reveal mt-16 flex flex-wrap gap-3">
          {study.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-85"
            >
              {link.label}
              <FaArrowRight className="h-3 w-3" />
            </a>
          ))}
        </div>

        {next.slug !== study.slug && (
          <Link href={`/work/${next.slug}`} className="group mt-24 flex items-center justify-between border-t border-border pt-8">
            <span>
              <span className="block text-xs uppercase tracking-wider text-secondary-foreground">Next case study</span>
              <span className="mt-1 block font-oswald text-4xl md:text-6xl">{next.name}</span>
            </span>
            <FaArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </main>
    </RippleShell>
  );
}
