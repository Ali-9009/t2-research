import Link from "next/link";

export default function PageHero({
  title,
  highlight,
  description,
  breadcrumb,
}: {
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: string;
}) {
  return (
    <header className="relative isolate w-full overflow-hidden border-b border-primary/10 bg-linear-to-r from-primary/10 via-primary/5 to-primary/20">
      {/* Soft Refracted Glass Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-linear-gradient(90deg,rgba(13,195,234,0.12)_0px,rgba(13,195,234,0.05)_5px,transparent_15px,rgba(255,255,255,0.35)_30px,rgba(255,255,255,0.15)_38px)] mask-[linear-gradient(to_right,transparent_15%,black_100%)]"
      />

      {/* Soft Vertical Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-primary/5 to-white/20"
      />

      {/* Page Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8 lg:pb-12">
        {/* Breadcrumb */}
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 font-sans text-xs font-medium text-muted sm:text-sm"
          >
            <Link
              href="/"
              className="transition-colors duration-300 hover:text-primary-dark"
            >
              Home
            </Link>

            <span aria-hidden="true" className="text-primary-dark/40">
              /
            </span>

            <span aria-current="page" className="font-medium text-primary-dark">
              {breadcrumb}
            </span>
          </nav>
        )}

        {/* Page Heading */}
        <h1 className="max-w-[850px] font-heading text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.04em] text-secondary">
          {title}{" "}
          {highlight && <span className="text-primary">{highlight}</span>}
        </h1>

        {/* Description */}
        {description && (
          <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
