import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCheck2 } from "lucide-react";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductVerification from "@/components/ProductVerification";
import LaboratoryTransparency from "@/components/LaboratoryTransparency";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import HomeHero from "@/components/HomeHero";

const heroFeatures = [
  {
    title: "≥99% Purity",
    description: "Verified quality",
    icon: "/icons/content.json",
  },
  {
    title: "US Lab Tested",
    description: "Independent COAs",
    icon: "/icons/verified.json",
  },
  {
    title: "Fast Shipping",
    description: "Nationwide delivery",
    icon: "/icons/truck.json",
  },
  {
    title: "24/7 Support",
    description: "Dedicated assistance",
    icon: "/icons/support.json",
  },
];

export default function HomePage() {
  return (
    <main>
      <HomeHero heroFeatures={heroFeatures}>
        <Hero />
      </HomeHero>

      <BenefitsMarquee />

      <ProductGrid />

      <WhyChooseUs />

      <section
        aria-labelledby="research-banner-heading"
        className="px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        <div className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-primary/10 bg-surface shadow-[0_8px_35px_rgba(8,13,16,0.05)]">
          {/* Desktop Banner */}
          <Image
            src="/assets-t/home-banner-1.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 1280px, 100vw"
            className="hidden object-cover object-center lg:block"
          />

          {/* Mobile Banner */}
          <Image
            src="/assets-t/home-banner-1-mobile.png"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-bottom lg:hidden"
          />

          {/* Desktop White Overlay — Left Side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-white/55 from-0% via-white/50 via-35% to-transparent to-65% lg:block"
          />

          {/* Mobile White Overlay — Top Side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/55 via-white/20 to-transparent lg:hidden"
          />

          {/* Content */}
          <div className="relative z-10 flex w-full flex-col items-start px-6 pt-10 pb-72 sm:px-10 sm:pt-12 sm:pb-[440px] md:px-12 md:pt-14 md:pb-110 lg:min-h-120 lg:justify-center lg:px-16 lg:py-14">
            <div className="w-full max-w-[520px]">
              {/* Heading */}
              <h2
                id="research-banner-heading"
                data-aos="fade-up"
                className="section-heading"
              >
                Research with
                <br />
                <span className="text-primary">Confidence.</span>
              </h2>

              {/* Description */}
              <p
                data-aos="fade-up"
                data-aos-delay="100"
                className="mt-4 max-w-[420px] text-md leading-[1.85] text-secondary/75 md:text-xl"
              >
                Premium research peptides. Uncompromising quality and
                transparency.
              </p>

              {/* CTA */}
              <div data-aos="fade-up" data-aos-delay="200" className="mt-6">
                <Link href="/shop" className="btn-primary group">
                  Discover Our Compounds
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CardSlider />

      <HowItWork />

      <ProductVerification />

      <USShippingCoverage />

      <LaboratoryTransparency />

      <Faqs />

      <CTASection />
    </main>
  );
}
