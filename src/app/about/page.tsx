import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Microscope,
  FlaskConical,
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const purpose = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To make research compounds and clear product documentation accessible to researchers who value precision and informed decision-making.",
  },
  {
    icon: Microscope,
    title: "Our Vision",
    description:
      "To earn lasting trust within the scientific community through transparency, consistency and a responsible approach to research.",
  },
];

const values = [
  {
    icon: FlaskConical,
    title: "Precision by Design",
    description:
      "Attention to detail and consistency guide our approach to research compounds.",
  },
  {
    icon: FileCheck2,
    title: "Clarity in Every Detail",
    description:
      "Accessible product information and laboratory documentation support informed research decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Research with Purpose",
    description:
      "A commitment to responsible scientific exploration and research-focused applications.",
  },
];

const standards = [
  {
    title: "Considered compound selection",
    description: "An emphasis on quality and consistency.",
  },
  {
    title: "Transparent documentation",
    description: "Access to batch-specific laboratory reports.",
  },
  {
    title: "Responsible sourcing",
    description: "A research-focused approach to product selection.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <section
        aria-labelledby="about-heading"
        className="px-4 pt-6 sm:pt-8 sm:px-6 lg:px-8"
      >
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-accent-light">
          <Image
            src="/assets-t/about-banner.png"
            alt=""
            fill
            priority
            unoptimized
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="hidden object-cover object-center lg:block"
          />
          <Image
            src="/assets-t/about-banner-mobile.png"
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-bottom lg:hidden"
          />

          <div className="relative z-10 flex flex-col items-start px-6 pt-10 pb-[260px] sm:px-10 sm:pt-14 sm:pb-[400px] lg:min-h-[480px] lg:justify-center lg:px-16 lg:py-16">
            <div className="max-w-[530px]">
              <h1
                id="about-heading"
                data-aos="fade-up"
                className="font-heading text-[clamp(2.5rem,4.5vw,4rem)] font-bold leading-[1.06] tracking-[-0.045em] text-secondary"
              >
                Built for <span className="text-primary">Discovery.</span>
              </h1>

              <p
                data-aos="fade-up"
                data-aos-delay="100"
                className="mt-5 max-w-[430px] font-sans text-sm leading-[1.85] text-secondary/80 sm:text-base"
              >
                Reliable research compounds, transparent documentation, and a
                commitment to scientific progress.
              </p>
              <div data-aos="fade-up" data-aos-delay="200" className="mt-7">
                <Link href="/shop" className="btn-primary group">
                  Explore Compounds{" "}
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="our-purpose-heading"
        className="px-4 py-12 sm:px-6 lg:px-8 md:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div data-aos="fade-up">
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Our purpose
            </p>
            <h2
              id="our-purpose-heading"
              className="font-heading text-[clamp(2rem,3.5vw,3.3rem)] font-bold leading-[1.12] tracking-tight text-secondary"
            >
              Advancing research.
              <br />
              <span className="text-primary">Building confidence.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-[1.9] text-muted sm:text-base">
              At T2 Research Labs, we believe meaningful research begins with
              confidence in the materials behind it. Our approach is grounded in
              clarity, attention to detail and a genuine respect for scientific
              discovery.
            </p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {purpose.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="flex items-start gap-5 py-7 sm:gap-6"
              >
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent-light text-primary">
                  <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-tight text-secondary">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-[1.8] text-muted sm:text-base">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl rounded-3xl border border-primary/10 bg-accent-light px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div data-aos="fade-up" className="max-w-xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              What defines us
            </p>
            <h2
              id="values-heading"
              className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl"
            >
              Principles behind every decision.
            </h2>
          </div>
          <div className="mt-10 grid divide-y divide-primary/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group py-7 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0"
              >
                <div className="mb-7 flex items-center justify-between">
                  <Icon
                    size={34}
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="text-primary transition-transform motion-safe:group-hover:-translate-y-1"
                  />
                </div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-secondary">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="standards-heading"
        className="px-4 py-12 sm:px-6 lg:px-8 md:py-16"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <figure
            data-aos="fade-up"
            className="relative overflow-hidden rounded-3xl bg-accent-light"
          >
            <Image
              src="/assets-t/about.png"
              alt="Scientific laboratory research"
              width={900}
              height={650}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full object-contain"
            />
          </figure>
          <div data-aos="fade-up" className="min-w-0">
            <h2
              id="standards-heading"
              className="font-heading text-[clamp(2rem,3.5vw,3.2rem)] font-bold leading-[1.12] tracking-tight text-secondary"
            >
              Confidence begins with{" "}
              <span className="text-primary">transparency.</span>
            </h2>
            <p className="mt-4 text-sm leading-[1.85] text-muted sm:text-base">
              From compound selection to product documentation, our focus is on
              providing the information researchers need to make informed
              decisions.
            </p>
            <div className="mt-7 divide-y divide-border border-y border-border">
              {standards.map(({ title, description }) => (
                <div key={title} className="flex items-start gap-3 py-4">
                  <CheckCircle2
                    size={20}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-secondary sm:text-base">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/coa" className="btn-primary group mt-7">
              Explore Lab Reports{" "}
              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
