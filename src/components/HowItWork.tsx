"use client";

import Script from "next/script";

const steps = [
  {
    title: "Place Your Order",
    description: "Choose your compounds and complete checkout.",
    icon: "/icons/order.json",
  },
  {
    title: "Order Confirmed",
    description: "Your order is reviewed and prepared for processing.",
    icon: "/icons/verified.json",
  },
  {
    title: "Secure Packaging",
    description: "Each product is carefully packed for safe transit.",
    icon: "/icons/package.json",
  },
  {
    title: "Ready to Ship",
    description: "Your package is handed to the delivery carrier.",
    icon: "/icons/truck.json",
  },
  {
    title: "Track & Receive",
    description: "Follow your shipment with available tracking details.",
    icon: "/icons/location.json",
  },
];

export default function HowItWork() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <h2
            id="how-it-works-heading"
            data-aos="fade-up"
            className="section-heading"
          >
            Your Order, <span className="text-primary">Simplified.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-4 max-w-xl font-sans text-md leading-relaxed text-muted md:text-xl"
          >
            Five simple steps from selection to delivery.
          </p>
        </header>

        {/* Process Cards */}
        <ol className="grid grid-cols-2 items-stretch gap-3 sm:gap-4 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-aos="fade-up"
              data-aos-delay={index * 70}
              className="h-full min-w-0 last:col-span-2 lg:last:col-span-1"
            >
              <article className="journey-card group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-primary/15 p-4 sm:p-5">
                {/* Background Icon Overlay */}
                <div
                  aria-hidden="true"
                  className="journey-overlay pointer-events-none absolute -right-12 -bottom-14 -z-10"
                >
                  <lord-icon
                    src={step.icon}
                    colors="primary:#0dc3ea,secondary:#0dc3ea"
                    style={{
                      width: "210px",
                      height: "210px",
                    }}
                  />
                </div>

                {/* Main Icon */}
                <div className="journey-icon relative flex size-[72px] shrink-0 items-center justify-center rounded-2xl border border-white bg-white/80">
                  <lord-icon
                    src={step.icon}
                    trigger="loop"
                    delay="2000"
                    colors="primary:#007f9c,secondary:#0dc3ea"
                    aria-hidden="true"
                    style={{
                      width: "58px",
                      height: "58px",
                    }}
                  />
                </div>

                {/* Card Content */}
                <div className="relative mt-5 flex flex-1 flex-col">
                  <h3 className="font-heading text-base leading-snug font-semibold text-secondary sm:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-2 font-sans text-sm leading-relaxed text-muted sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>

      <style jsx global>{`
        .journey-card {
          background: linear-gradient(
            135deg,
            var(--color-accent-light) 0%,
            #ffffff 40%,
            var(--color-accent) 75%,
            color-mix(in srgb, var(--color-primary) 16%, white) 100%
          );

          box-shadow:
            inset 0 1px 3px rgb(255 255 255 / 90%),
            0 3px 12px rgb(0 0 0 / 2%);

          transition: border-color 0.5s ease;
        }

        /* Smooth background reveal */

        .journey-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;

          background: linear-gradient(
            135deg,
            white 0%,
            var(--color-accent) 50%,
            color-mix(in srgb, var(--color-primary) 25%, white) 100%
          );

          opacity: 0;
          transition: opacity 0.65s ease-in-out;
        }

        /* Decorative icon */

        .journey-overlay {
          opacity: 0.09;
          transform: translate3d(0, 0, 0) rotate(-15deg);

          transition:
            transform 0.85s cubic-bezier(0.25, 0.46, 0.45, 0.94),
            opacity 0.65s ease;
        }

        /* Main icon surface */

        .journey-icon {
          box-shadow:
            inset 0 1px 3px rgb(255 255 255 / 90%),
            0 4px 14px rgb(0 0 0 / 3%);

          transition: transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        /* Hover effects */

        @media (hover: hover) {
          .journey-card:hover {
            border-color: color-mix(
              in srgb,
              var(--color-primary) 45%,
              transparent
            );
          }

          .journey-card:hover::before {
            opacity: 1;
          }

          .journey-card:hover .journey-overlay {
            opacity: 0.17;
            transform: translate3d(-14px, -10px, 0) rotate(-5deg);
          }

          .journey-card:hover .journey-icon {
            transform: translate3d(0, -4px, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .journey-card,
          .journey-card::before,
          .journey-icon,
          .journey-overlay {
            transition: none;
          }

          .journey-card:hover .journey-icon,
          .journey-card:hover .journey-overlay {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
