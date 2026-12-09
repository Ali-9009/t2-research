"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  LockKeyhole,
  Check,
} from "lucide-react";
import Image from "next/image";

const STORAGE_KEY = "ascend-researcher-verified-v1";

type ResearcherGateProps = {
  children: ReactNode;
};

type GatePhase = "checking" | "prompt" | "accepted";

export default function ResearcherGate({ children }: ResearcherGateProps) {
  const [phase, setPhase] = useState<GatePhase>("checking");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [researchConfirmed, setResearchConfirmed] = useState(false);

  const firstCheckboxRef = useRef<HTMLInputElement>(null);

  const canContinue = ageConfirmed && researchConfirmed;

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "accepted") {
        setPhase("accepted");
        return;
      }
    } catch {}

    setPhase("prompt");
  }, []);

  useEffect(() => {
    if (phase !== "prompt") return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    firstCheckboxRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [phase]);

  const acceptedNowRef = useRef(false);

  const handleContinue = () => {
    if (!canContinue) return;

    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}

    acceptedNowRef.current = true;

    setPhase("accepted");
  };

  useEffect(() => {
    if (phase !== "accepted" || !acceptedNowRef.current) return;

    acceptedNowRef.current = false;

    window.dispatchEvent(new Event("researcher-gate:accepted"));
  }, [phase]);

  if (phase === "checking") {
    return (
      <div aria-hidden="true" className="fixed inset-0 z-[99999] bg-white" />
    );
  }

  if (phase === "accepted") {
    return <>{children}</>;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="verification-title"
      aria-describedby="verification-description"
      className="fixed inset-0 z-[99999] overflow-y-auto bg-white lg:overflow-hidden"
    >
      <div className="grid min-h-dvh grid-cols-1 lg:h-dvh lg:grid-cols-2">
        {/* =====================================
            LEFT — BRAND SHOWCASE
        ===================================== */}

        <section
          aria-label="T2 Research Labs welcome"
          className="relative hidden min-h-0 overflow-hidden bg-primary/10 lg:block lg:h-full"
        >
          <Image
            src="/assets-t/research-gate.png"
            alt="T2 Research Labs research products"
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />

          {/* Bottom Content */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-accent/95 via-accent-light/75 to-transparent px-8 pt-20 pb-8 xl:px-12 xl:pb-12">
            <h2 className="max-w-xl font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-[1.12] tracking-[-0.035em] text-secondary">
              Inspired by Science.
              <span className="block text-primary">Driven by Discovery.</span>
            </h2>

            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-secondary/80">
              Supporting scientific exploration through quality research
              compounds.
            </p>
          </div>
        </section>

        {/* =====================================
            RIGHT — VERIFICATION
        ===================================== */}

        <section className="hero-glass relative isolate flex min-h-dvh flex-col overflow-hidden px-5 py-8 sm:px-10 sm:py-12 lg:h-full lg:min-h-0 lg:overflow-y-auto xl:px-16">
          <div className="relative z-10 mx-auto my-auto w-full max-w-[510px]">
            {/* Heading */}
            <h1
              id="verification-title"
              className="font-heading text-[32px] leading-[1.08] font-bold tracking-[-0.045em] text-dark sm:text-[40px] xl:text-[44px]"
            >
              Researcher <span className="text-primary">Verification.</span>
            </h1>

            <p
              id="verification-description"
              className="mt-4 max-w-md text-sm font-medium leading-[1.85] text-muted"
            >
              Welcome to T2 Research Labs. Our products are intended exclusively
              for qualified researchers and laboratory use. Please confirm the
              following requirements to continue.
            </p>

            {/* =====================================
                VERIFICATION CHECKBOXES
            ===================================== */}

            <fieldset className="mt-7 space-y-3">
              <legend className="sr-only">
                Researcher eligibility requirements
              </legend>

              {/* Age Confirmation */}
              <label
                className={`relative flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
                  ageConfirmed
                    ? "border-primary/50 bg-primary/10"
                    : "border-border bg-white/80 hover:border-primary/40 hover:bg-white"
                }`}
              >
                <input
                  ref={firstCheckboxRef}
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(event) => setAgeConfirmed(event.target.checked)}
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-dark peer-focus-visible:ring-offset-2 ${
                    ageConfirmed
                      ? "border-primary-dark bg-primary-dark text-white"
                      : "border-primary/40 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-sm leading-6 text-muted">
                  I confirm that I am at least{" "}
                  <strong className="font-semibold text-dark">
                    21 years of age.
                  </strong>
                </span>
              </label>

              {/* Research Confirmation */}
              <label
                className={`relative flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
                  researchConfirmed
                    ? "border-primary/50 bg-primary/10"
                    : "border-border bg-white/80 hover:border-primary/40 hover:bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={researchConfirmed}
                  onChange={(event) =>
                    setResearchConfirmed(event.target.checked)
                  }
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-dark peer-focus-visible:ring-offset-2 ${
                    researchConfirmed
                      ? "border-primary-dark bg-primary-dark text-white"
                      : "border-primary/40 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-sm leading-6 text-muted">
                  I confirm that I am a{" "}
                  <strong className="font-semibold text-dark">
                    qualified researcher
                  </strong>{" "}
                  purchasing exclusively for{" "}
                  <strong className="font-semibold text-dark">
                    laboratory or in-vitro research
                  </strong>
                  , not for human or veterinary use.
                </span>
              </label>
            </fieldset>

            {/* =====================================
                CONTINUE BUTTON
            ===================================== */}

            <button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              className="btn-primary mt-6 h-13 w-full"
            >
              Enter T2 Research Labs
            </button>

            {/* =====================================
                RESEARCH DISCLAIMER
            ===================================== */}

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-primary/10 bg-white/50 p-3.5">
              <ShieldCheck
                size={18}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-primary-dark"
                aria-hidden="true"
              />

              <p className="text-sm leading-6 text-dark/70">
                All products are designated for research use only and are not
                intended for human consumption, veterinary use, diagnostic,
                therapeutic, or medical applications.
              </p>
            </div>

            {/* =====================================
                BOTTOM LINKS
            ===================================== */}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-5">
              <a
                href="https://www.google.com/"
                className="text-xs font-semibold text-primary-dark underline-offset-4 transition-colors duration-300 hover:text-dark hover:underline"
              >
                Not a researcher? Exit website
              </a>

              <span className="flex items-center gap-1.5 text-[11px] text-muted">
                <LockKeyhole size={13} />
                Researcher Confirmation
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
