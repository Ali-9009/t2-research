"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import {
  Truck,
  MapPin,
  Clock3,
  PackageCheck,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";

import usa from "@/data/us-map-data.json";

const hub = { x: 115.5, y: 314.8 };

const destinations = [
  { name: "Seattle", x: 124.3, y: 51.6 },
  { name: "Denver", x: 328.9, y: 240.9 },
  { name: "Minneapolis", x: 546, y: 163 },
  { name: "Chicago", x: 575.2, y: 201.2 },
  { name: "Nashville", x: 614, y: 321 },
  { name: "New York", x: 768.3, y: 192.4 },
];

const stateNames: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
  DC: "District of Columbia",
};

const benefits = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Shipping across the United States.",
  },
  {
    icon: PackageCheck,
    title: "Secure Packaging",
    description: "Carefully protected for every journey.",
  },
];

export default function USShippingCoverage() {
  const [activeState, setActiveState] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const selectedCity = hoveredCity || (hoveredState ? null : activeCity);
  const selectedState = hoveredState || activeState;

  const location =
    hoveredCity ||
    (hoveredState ? stateNames[hoveredState] : null) ||
    activeCity ||
    (activeState ? stateNames[activeState] : null);

  const reset = () => {
    setActiveState(null);
    setHoveredState(null);
    setActiveCity(null);
    setHoveredCity(null);
  };

  const selectState = (id: string) => {
    setActiveState(id);
    setActiveCity(null);
  };

  const selectCity = (name: string) => {
    setActiveCity(name);
    setActiveState(null);
  };

  const handleKey = (event: KeyboardEvent<SVGElement>, action: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };

  return (
    <section
      aria-labelledby="shipping-coverage-title"
      className="relative isolate overflow-hidden bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Layout */}
        <div className="grid items-center gap-7 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          {/* Map Surface */}
          <div
            data-aos="fade-up"
            className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-primary/15 bg-linear-to-br from-accent-light via-white to-primary/15"
          >
            {/* Map Background Texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,var(--color-primary)_1px,transparent_1px)] bg-size-[24px_24px] opacity-[0.09]"
            />

            {/* Decorative Radar Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-48 -left-48 -z-10 size-[500px] rounded-full border border-primary/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 -z-10 size-[370px] rounded-full border border-primary/10"
            />

            {/* Map Toolbar */}
            <header className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex size-2.5">
                  <span className="absolute size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />
                  <span className="relative size-full rounded-full bg-primary" />
                </span>

                <p className="font-sans text-sm font-semibold text-secondary sm:text-base">
                  US Shipping Network
                </p>
              </div>

              <button
                type="button"
                onClick={reset}
                aria-label="Reset shipping map"
                className="group flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-secondary shadow-sm transition-colors duration-300 hover:border-primary/30 hover:bg-accent"
              >
                <RotateCcw
                  size={18}
                  strokeWidth={1.7}
                  className="transition-transform duration-500 motion-safe:group-hover:-rotate-45"
                />
              </button>
            </header>

            {/* Interactive SVG Map */}
            <div className="px-2 sm:px-4">
              <svg
                viewBox="0 0 900 540"
                role="group"
                aria-label="Illustrative United States shipping network"
                className="block h-auto w-full"
              >
                <path d={usa.outline} fill="var(--color-accent)" />

                {/* Interactive States */}
                {usa.states.map((state) => {
                  const selected = selectedState === state.id && !selectedCity;

                  const name = stateNames[state.id] || state.id;

                  return (
                    <path
                      key={state.id}
                      d={state.d}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${name}`}
                      aria-pressed={activeState === state.id}
                      fill={
                        selected || state.id === "CA"
                          ? "var(--color-primary)"
                          : "color-mix(in srgb, var(--color-primary) 24%, white)"
                      }
                      stroke="white"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      className="cursor-pointer outline-none transition-colors duration-300 focus-visible:stroke-secondary"
                      onMouseEnter={() => setHoveredState(state.id)}
                      onMouseLeave={() => setHoveredState(null)}
                      onFocus={() => setHoveredState(state.id)}
                      onBlur={() => setHoveredState(null)}
                      onClick={() => selectState(state.id)}
                      onKeyDown={(event) =>
                        handleKey(event, () => selectState(state.id))
                      }
                    >
                      <title>{name}</title>
                    </path>
                  );
                })}

                {/* Animated Shipping Routes */}
                {destinations.map((city, index) => {
                  const active = selectedCity === city.name;

                  const route = `
                    M ${hub.x} ${hub.y}
                    Q ${(hub.x + city.x) / 2}
                    ${Math.min(hub.y, city.y) - 70}
                    ${city.x} ${city.y}
                  `;

                  return (
                    <g
                      key={city.name}
                      opacity={selectedCity && !active ? 0.15 : 1}
                      className="pointer-events-none transition-opacity duration-500"
                    >
                      <path
                        d={route}
                        fill="none"
                        stroke="var(--color-primary-dark)"
                        strokeWidth={active ? 2.8 : 1.5}
                        opacity="0.4"
                      />

                      <path
                        d={route}
                        fill="none"
                        stroke="var(--color-primary-dark)"
                        strokeWidth={active ? 3 : 2}
                        strokeLinecap="round"
                        strokeDasharray="8 42"
                        className="t2-delivery-route"
                        style={{
                          animationDelay: `${index * -0.5}s`,
                        }}
                      />
                    </g>
                  );
                })}

                {/* Destination Cities */}
                {destinations.map((city) => {
                  const active = selectedCity === city.name;

                  return (
                    <g
                      key={city.name}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${city.name}`}
                      aria-pressed={activeCity === city.name}
                      className="group cursor-pointer outline-none"
                      onMouseEnter={() => setHoveredCity(city.name)}
                      onMouseLeave={() => setHoveredCity(null)}
                      onFocus={() => setHoveredCity(city.name)}
                      onBlur={() => setHoveredCity(null)}
                      onClick={() => selectCity(city.name)}
                      onKeyDown={(event) =>
                        handleKey(event, () => selectCity(city.name))
                      }
                    >
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r="22"
                        fill="transparent"
                      />

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 14 : 10}
                        fill="var(--color-primary)"
                        opacity="0.22"
                      />

                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={active ? 7 : 5}
                        fill="var(--color-primary-dark)"
                        stroke="white"
                        strokeWidth="2.5"
                        className="group-focus-visible:stroke-secondary"
                      />

                      <text
                        x={city.x}
                        y={city.y - 17}
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="600"
                        fill="var(--color-secondary)"
                        stroke="white"
                        strokeWidth="4"
                        paintOrder="stroke"
                        className="pointer-events-none font-sans"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}

                {/* Dispatch Hub */}
                <g className="pointer-events-none">
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="19"
                    fill="var(--color-primary)"
                    className="t2-delivery-pulse"
                  />

                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="8"
                    fill="var(--color-secondary)"
                    stroke="white"
                    strokeWidth="3"
                  />

                  <text
                    x={hub.x}
                    y={hub.y + 35}
                    fontSize="18"
                    fontWeight="700"
                    textAnchor="middle"
                    fill="var(--color-secondary)"
                    stroke="white"
                    strokeWidth="4"
                    paintOrder="stroke"
                    className="font-sans"
                  >
                    Los Angeles
                  </text>
                </g>
              </svg>
            </div>

            {/* Compact Map Footer */}
            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 bg-white/50 px-4 py-3 sm:px-6">
              <span className="flex items-center gap-2 font-sans text-sm text-muted">
                <span className="size-2.5 rounded-full bg-primary" />
                Domestic shipping
              </span>

              <span className="font-sans text-sm text-muted">
                Select a state or city
              </span>
            </footer>
          </div>

          {/* Shipping Content */}
          <div data-aos="fade-up" data-aos-delay="100" className="min-w-0">
            {/* Main Heading */}
            <header>
              <h2 id="shipping-coverage-title" className="section-heading">
                Research Delivered.
                <br />
                <span className="text-primary">Coast to Coast.</span>
              </h2>

              <p className="mt-4 max-w-lg font-sans text-md leading-relaxed text-muted md:text-xl">
                From careful preparation to reliable delivery, we make receiving
                your research compounds simple.
              </p>
            </header>

            {/* Interactive Destination */}
            <div className="relative mt-6 flex items-center gap-3 overflow-hidden rounded-2xl border border-primary/15 bg-linear-to-br from-white to-accent p-4">
              <MapPin
                size={120}
                strokeWidth={0.8}
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 -bottom-12 rotate-12 text-primary/10"
              />

              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary-dark shadow-sm">
                <MapPin size={25} strokeWidth={1.7} />
              </span>

              <div aria-live="polite" className="relative min-w-0 flex-1">
                <p className="font-sans text-sm text-muted">
                  {location ? "Selected destination" : "Dispatch origin"}
                </p>

                <h3 className="mt-1 font-heading text-lg font-semibold leading-snug text-secondary">
                  {location || "Los Angeles, California"}
                </h3>
              </div>

              <ArrowUpRight
                size={21}
                strokeWidth={1.6}
                className="relative shrink-0 text-primary-dark"
                aria-hidden="true"
              />
            </div>

            {/* Shipping Benefits */}
            <ul className="mt-4 divide-y divide-border">
              {benefits.map(({ icon: Icon, title, description }) => (
                <li
                  key={title}
                  className="group flex items-center gap-3.5 py-3"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-primary-dark transition-[transform,background-color] duration-500 ease-out group-hover:bg-accent motion-safe:group-hover:-translate-y-0.5">
                    <Icon size={24} strokeWidth={1.6} />
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-semibold text-secondary">
                      {title}
                    </h3>

                    <p className="mt-0.5 font-sans text-sm leading-relaxed text-muted">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .t2-delivery-route {
          animation: t2-delivery-flow 3s linear infinite;
        }

        @keyframes t2-delivery-flow {
          from {
            stroke-dashoffset: 50;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        .t2-delivery-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: t2-delivery-pulse 3s ease-out infinite;
        }

        @keyframes t2-delivery-pulse {
          0% {
            transform: scale(0.65);
            opacity: 0.5;
          }

          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .t2-delivery-route,
          .t2-delivery-pulse {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
