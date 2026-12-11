import Link from "next/link";
import {
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
  Headphones,
  CalendarDays,
  AlignLeft,
} from "lucide-react";

import PageHero from "@/components/PageHero";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
  lastUpdated?: string;
}

export default function LegalPage({
  title,
  sections,
  lastUpdated,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        breadcrumb={title}
        title={title}
        description="Built on trust, clarity, and transparency."
      />

      <div className="mx-auto grid max-w-7xl items-start gap-7 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        {/* =====================================
            TABLE OF CONTENTS
        ===================================== */}

        <aside className="min-w-0 transition-[top] duration-300 ease-out motion-reduce:transition-none lg:sticky lg:top-[var(--gallery-sticky-top,90px)]">
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            {/* Navigation Header */}
            <header className="flex items-center gap-3 border-b border-primary/10 bg-linear-to-r from-primary/10 to-primary/5 px-5 py-4">
              <AlignLeft
                size={21}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-primary-dark"
              />

              <h2 className="font-heading text-lg font-semibold tracking-tight text-secondary">
                On This Page
              </h2>
            </header>

            {/* Navigation Links */}
            <nav
              aria-label="Policy contents"
              className="max-h-[55vh] space-y-1 overflow-y-auto p-2.5"
            >
              {sections.map((section, index) => (
                <a
                  key={index}
                  href={`#policy-heading-${index}`}
                  className="group flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-300 hover:bg-primary/8 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-primary/40 transition-colors group-hover:bg-primary"
                  />

                  <span className="min-w-0 flex-1 font-sans text-sm font-medium leading-relaxed text-secondary transition-colors duration-300 group-hover:text-primary-dark">
                    {section.title}
                  </span>

                  <ChevronRight
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-primary/50 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </nav>

            {/* Last Updated */}
            {lastUpdated && (
              <div className="flex items-center gap-3 border-t border-border bg-surface/50 px-5 py-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary-dark">
                  <CalendarDays
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>

                <div>
                  <p className="text-xs text-muted">Last updated</p>

                  <time className="mt-1 block text-sm font-semibold text-secondary">
                    {lastUpdated}
                  </time>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* =====================================
            LEGAL DOCUMENT
        ===================================== */}

        <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-white">
          {/* Document Header */}
          <header className="relative isolate overflow-hidden border-b border-primary/10 bg-linear-to-r from-primary/10 via-accent-light to-primary/15 px-5 py-5 sm:px-8 sm:py-6">
            {/* Subtle Glass Pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 bg-[repeating-linear-gradient(90deg,rgba(13,195,234,0.07)_0px,transparent_12px,rgba(255,255,255,0.35)_28px)] mask-[linear-gradient(to_right,transparent,black)]"
            />

            <div className="flex items-center gap-3.5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white bg-white/80 text-primary-dark">
                <ShieldCheck size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div>
                <p className="font-heading text-lg font-semibold tracking-tight text-secondary">
                  T² Research Labs
                </p>

                <p className="mt-1 font-sans text-sm text-muted">
                  Legal Documentation
                </p>
              </div>
            </div>
          </header>

          {/* Policy Sections */}
          <div className="divide-y divide-border px-5 sm:px-8 lg:px-10">
            {sections.map((section, index) => (
              <section
                key={index}
                aria-labelledby={`policy-heading-${index}`}
                className="scroll-mt-28 py-6 sm:py-8"
              >
                {/* Section Heading */}
                <header className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 h-6 w-1 shrink-0 rounded-full bg-linear-to-b from-primary-dark to-primary"
                  />

                  <h2
                    id={`policy-heading-${index}`}
                    className="scroll-mt-28 font-heading text-xl font-semibold leading-snug tracking-tight text-secondary sm:text-2xl"
                  >
                    {section.title}
                  </h2>
                </header>

                {/* Section Content */}
                <div className="mt-4 space-y-4">
                  {section.paragraphs?.map((paragraph, i) => (
                    <p
                      key={i}
                      className="font-sans text-sm leading-[1.85] text-secondary/75 wrap-break-word sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* Policy List */}
                  {!!section.items?.length && (
                    <ul className="space-y-3 rounded-xl border border-primary/10 bg-linear-to-br from-primary/5 to-accent-light/50 p-4 sm:p-5">
                      {section.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 font-sans text-sm leading-relaxed text-secondary/75 sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary-dark"
                          />

                          <span className="min-w-0 wrap-break-word">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          {/* =====================================
              SUPPORT PANEL
          ===================================== */}

          <aside
            aria-label="Policy assistance"
            className="mx-5 mt-2 mb-5 rounded-xl border border-primary/15 bg-linear-to-r from-primary/10 to-primary/20 p-5 sm:mx-8 sm:mb-8 sm:p-6 lg:mx-10"
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white bg-white/80 text-primary-dark">
                  <Headphones size={24} strokeWidth={1.7} aria-hidden="true" />
                </span>

                <div>
                  <h2 className="font-heading text-lg font-semibold tracking-tight text-secondary sm:text-xl">
                    Have Questions?
                  </h2>

                  <p className="mt-1 font-sans text-sm leading-relaxed text-muted">
                    Get in touch for further clarification.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="btn-primary group w-full shrink-0 sm:w-auto"
              >
                Contact Us
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </aside>
        </article>
      </div>
    </main>
  );
}
