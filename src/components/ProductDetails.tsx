"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Product, ProductVariant } from "@/data/products";
import Image from "next/image";
import {
  FileCheck2,
  FlaskConical,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Headphones,
  Package,
  ChevronDown,
  Truck,
} from "lucide-react";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

import { useCart } from "@/context/CartContext";
import BestSeller from "./BestSeller";
import Link from "next/link";

const money = (value: number) => formatMoney(Number(value) || 0);

function Gallery({ product }: { product: Product }) {
  const images = useMemo(
    () => [
      ...new Set(
        [product.image, ...(product.gallery || [])].filter(
          (image): image is string => Boolean(image)
        )
      ),
    ],
    [product.image, product.gallery]
  );
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setActive(0);
    setZoom(false);
  }, [product.slug]);

  useEffect(() => {
    if (!zoom) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) =>
      event.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [zoom]);

  const current = images[active] || images[0];

  return (
    <div className="w-full min-w-0">
      {/* MAIN PRODUCT IMAGE */}

      <div className="relative h-[350px] w-full overflow-hidden rounded-[26px] bg-[var(--ivory)] sm:h-130 lg:h-160">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
            className="object-fill transition-transform duration-700 ease-out hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FlaskConical size={80} className="text-primary/25" />
          </div>
        )}
      </div>

      {/* PRODUCT THUMBNAILS */}

      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`relative h-[76px] w-[76px] overflow-hidden rounded-xl border-2 bg-[var(--ivory)] transition-colors ${
                active === index
                  ? "border-primary"
                  : "hover:border-primary/30 border-transparent"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="76px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Strengths({
  variants,
  index,
  setIndex,
}: {
  variants: ProductVariant[];
  index: number;
  setIndex: (index: number) => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[#29232D]">
          Select Strength
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {variants.map((variant, i) => {
          const selected = i === index;
          const soldOut = variant.inStock === false;

          return (
            <button
              key={variant.id || i}
              type="button"
              disabled={soldOut}
              aria-pressed={selected}
              onClick={() => setIndex(i)}
              className={`inline-flex h-[30px] shrink-0 items-center justify-center rounded-full border px-2.5 text-xs leading-none font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:h-8 sm:px-3 sm:text-[13px] ${
                selected
                  ? "border-secondary bg-secondary text-white shadow-sm"
                  : "border-primary/20 bg-white text-dark hover:border-secondary/50 hover:bg-primary/5"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {variant.label}

              {soldOut && (
                <span className="ml-1.5 text-[10px] font-normal">
                  (Sold out)
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Packs({
  product,
  price,
  selectedPack,
  setSelectedPack,
  stock,
}: {
  product: Product;
  price: number;
  selectedPack: number;
  setSelectedPack: (size: number) => void;
  stock: number;
}) {
  return (
    <section aria-labelledby="packs-title">
      <div className="my-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="packs-title"
            className="text-[13px] font-semibold text-[#29232D]"
          >
            Bundle & Save
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-7 pt-2 sm:gap-x-4 md:grid-cols-4">
        {PACK_OPTIONS.map((pack, index) => {
          const selected = selectedPack === pack.quantity;
          const unavailable = pack.quantity > stock;
          const bottleCount = Math.min(pack.quantity, 6);

          const bottlePositions = [
            { x: 0, y: 0, z: 6 },
            { x: -10, y: 2, z: 5 },
            { x: 10, y: 2, z: 5 },
            { x: -20, y: 4, z: 4 },
            { x: 20, y: 4, z: 4 },
            { x: 0, y: 6, z: 3 },
          ];

          const positions =
            bottleCount === 2
              ? [
                  { x: -7, y: 0, z: 6 },
                  { x: 7, y: 2, z: 5 },
                ]
              : bottlePositions.slice(0, bottleCount);

          const discountedUnitPrice =
            Math.round(price * (1 - pack.discountPercent / 100) * 100) / 100;

          return (
            <button
              key={pack.quantity}
              type="button"
              disabled={unavailable}
              aria-pressed={selected}
              onClick={() => setSelectedPack(pack.quantity)}
              className={`group relative flex min-w-0 flex-col items-center rounded-2xl border px-2 pt-5 pb-4 text-center transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                selected
                  ? "border-primary bg-primary/10 ring-1 ring-primary shadow-sm"
                  : "border-primary/15 bg-white enabled:hover:-translate-y-0.5 enabled:hover:border-primary/50 enabled:hover:bg-primary/2"
              }`}
            >
              {/* Savings Badge */}
              <span
                className={`absolute -top-3 left-1/2 flex h-6 -translate-x-1/2 items-center justify-center rounded-full px-3 text-[10px] font-bold tracking-wide whitespace-nowrap ${
                  index === 2
                    ? "bg-linear-to-r from-primary-dark to-primary text-white"
                    : "border border-primary/20 bg-secondary text-white"
                }`}
              >
                {pack.discountPercent > 0
                  ? `SAVE ${pack.discountPercent}%`
                  : "STANDARD"}
              </span>

              {/* Product Vials */}
              <span className="relative flex h-[60px] w-full items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 sm:h-[70px]">
                {positions.map((position, index) => (
                  <span
                    key={index}
                    className="absolute h-full w-[28px] sm:w-[36px]"
                    style={{
                      left: `calc(50% + ${position.x}px)`,
                      bottom: `${position.y}px`,
                      transform: "translateX(-50%)",
                      zIndex: position.z,
                    }}
                  >
                    <Image
                      src="/assets-t/pack.png"
                      alt=""
                      fill
                      sizes="(min-width: 640px) 36px, 28px"
                      className="object-contain object-bottom drop-shadow-sm"
                    />
                  </span>
                ))}
              </span>

              {/* Pack Quantity */}
              <span className="font-heading mt-3 text-sm leading-tight font-bold text-dark uppercase sm:text-base">
                {pack.label}
              </span>

              {/* Unit Price */}
              <span className="mt-2 text-xs font-medium text-muted">
                <strong className="font-semibold text-dark">
                  {formatMoney(discountedUnitPrice)}
                </strong>{" "}
                each
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Quantity({
  value,
  onChange,
  max = 99,
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <div className="flex h-10 w-[100px] shrink-0 items-center justify-between rounded-full border border-primary/20 bg-primary/2 px-1 sm:h-13 sm:w-[112px]">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className="grid size-7 shrink-0 place-items-center rounded-full text-primary-dark transition-colors duration-300 enabled:hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-30 sm:size-8"
      >
        <Minus size={14} />
      </button>

      <span className="font-heading text-[13px] font-semibold text-dark tabular-nums">
        {value}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="grid size-7 shrink-0 place-items-center rounded-full text-primary-dark transition-colors duration-300 enabled:hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-30 sm:size-8"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

function Assurance({ product }: { product: Product }) {
  const rows = [
    {
      icon: ShieldCheck,
      title: "5X Quality Testing",
      description: "Five tests per batch.",
    },
    {
      icon: FileCheck2,
      title: "US Lab Verified",
      description: "Batch-specific COAs.",
      href: product.coa || "/coa",
      external: Boolean(product.coa),
    },
    {
      icon: Truck,
      title: "Same-Day Dispatch",
      description: "Fast, secure shipping.",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Always here to help.",
      href: "/contact",
    },
  ];

  return (
    <section aria-label="Product services" className="mt-5">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {rows.map((row) => {
          const Icon = row.icon;

          const content = (
            <div className="flex min-w-0 items-start gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-accent text-primary transition-colors duration-300 group-hover:bg-primary/15 sm:size-10">
                <Icon size={22} strokeWidth={1.7} />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-xs font-semibold leading-5 text-secondary transition-colors duration-300 group-hover:text-primary sm:text-sm">
                  {row.title}
                </h3>

                <p className="mt-0.5 font-sans text-[11px] leading-[1.5] text-muted sm:text-xs">
                  {row.description}
                </p>
              </div>
            </div>
          );

          const className =
            "group block min-w-0 rounded-xl border border-primary/15 bg-linear-to-br from-white to-accent-light p-3 transition-all duration-300 hover:border-primary/30 hover:from-accent-light hover:to-accent sm:p-3.5";

          if (row.href) {
            return row.external ? (
              <a
                key={row.title}
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                aria-label={row.title}
              >
                {content}
              </a>
            ) : (
              <Link
                key={row.title}
                href={row.href}
                className={className}
                aria-label={row.title}
              >
                {content}
              </Link>
            );
          }

          return (
            <article key={row.title} className={className}>
              {content}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ProductAccordion({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="group border-b border-[#EEE7EF]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 marker:hidden [&::-webkit-details-marker]:hidden">
        <span className="font-heading text-secondary text-[16px] font-semibold sm:text-[17px]">
          {title}
        </span>

        <span className="text-white flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary">
          <ChevronDown
            size={20}
            className="transition-transform duration-300 group-open:rotate-180"
          />
        </span>
      </summary>

      <div className="pb-6 text-sm leading-7 text-[#756B78]">{children}</div>
    </details>
  );
}

export default function ProductDetails({ product }: { product: Product }) {
  const variants = product.variants || [];

  const [variantIndex, setVariantIndex] = useState(product.defaultVariant ?? 0);
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  const addToCartRef = useRef<HTMLButtonElement>(null);
  const [showStickyCart, setShowStickyCart] = useState(false);

  useEffect(() => {
    const button = addToCartRef.current;
    if (!button) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const passedButton = entry.boundingClientRect.bottom <= 0;
        setShowStickyCart(!entry.isIntersecting && passedButton);
      },
      { threshold: 0 }
    );

    observer.observe(button);

    return () => observer.disconnect();
  }, []);

  // ✅ ADD THIS NEW useEffect
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sticky-cart-offset",
      showStickyCart ? "70px" : "0px"
    );

    return () => {
      document.documentElement.style.removeProperty("--sticky-cart-offset");
    };
  }, [showStickyCart]);

  const { addItem } = useCart();

  useEffect(() => {
    setVariantIndex(product.defaultVariant ?? 0);
    setSelectedPack(1);
    setQuantity(1);
    setCartMessage("");
  }, [product.slug, product.defaultVariant]);

  useEffect(() => {
    if (!cartMessage) return;

    const id = setTimeout(() => setCartMessage(""), 3500);

    return () => clearTimeout(id);
  }, [cartMessage]);

  const variant = variants[variantIndex] || variants[0];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const unitPrice = Number(variant?.price ?? 0);
  const hasPrice = variant?.price != null && Number.isFinite(unitPrice);

  const bundleActive = Boolean(pack && quantity >= packSize);
  const discountPercent = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discountPercent) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const totalBottles = quantity;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const maxQuantity = Math.min(99, stock);

  const canAdd =
    hasPrice &&
    variant?.inStock !== false &&
    quantity >= 1 &&
    quantity <= maxQuantity;

  // Use product-specific specifications when available.
  // These fallback values are the specifications you supplied.
  // Replace them with the correct values for each product.
  const specifications = {
    casNumber: product.specifications?.casNumber ?? "137525-51-0",

    molecularWeight: product.specifications?.molecularWeight ?? "1419.5 g/mol",

    molecularFormula:
      product.specifications?.molecularFormula ?? "C62H98N16O22",

    strengths: product.specifications?.strengths ?? variant?.label ?? "10 MG",

    form: product.specifications?.form ?? "Lyophilised powder",

    container: product.specifications?.container ?? "Sealed glass vial",

    intendedUse:
      product.specifications?.intendedUse ?? "In-vitro research only",
  };

  const specificationRows = [
    {
      label: "CAS Number",
      value: specifications.casNumber,
    },
    {
      label: "Molecular Weight",
      value: specifications.molecularWeight,
    },
    {
      label: "Molecular Formula",
      value: specifications.molecularFormula,
    },
    {
      label: "Strengths",
      value: specifications.strengths,
    },
    {
      label: "Form",
      value: specifications.form,
    },
    {
      label: "Container",
      value: specifications.container,
    },
    {
      label: "Intended Use",
      value: specifications.intendedUse,
    },
  ];

  // Example:
  // coaPdf: "/certificates/product-coa.pdf"
  const certificatePdf = "/assets-t/certificate.pdf";

  const changeVariant = (index: number) => {
    setVariantIndex(index);
    setQuantity(selectedPack ?? 1);
  };

  const changePack = (size: number) => {
    setSelectedPack(size);
    setQuantity(size ?? 1);
  };
  const handleAddToCart = () => {
    if (!variant || !canAdd) {
      setCartMessage("Selected quantity is unavailable.");
      return;
    }

    try {
      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      setCartMessage("");
    } catch (error) {
      setCartMessage(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <main className="min-h-screen">
      <section className="px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
            {/* Sticky Product Gallery */}
            <div className="min-w-0 transition-[top] duration-300 ease-out motion-reduce:transition-none lg:sticky lg:top-[var(--gallery-sticky-top,34px)] lg:self-start">
              <Gallery product={product} />
            </div>

            {/* Product Information */}
            <div className="min-w-0">
              <header>
                <h1 className="font-heading text-[clamp(28px,3.2vw,45px)] font-semibold leading-[1.12] tracking-[-0.025em] text-secondary">
                  {product.name}
                </h1>
              </header>

              <div className="mt-3 flex flex-nowrap items-center gap-1.5 sm:flex-wrap sm:gap-2">
                {[
                  {
                    icon: FlaskConical,
                    label: "PURITY ≥99%",
                    style:
                      "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
                  },
                  {
                    icon: FileCheck2,
                    label: "Lot-linked COA",
                    style:
                      "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Research use only",
                    style:
                      "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
                  },
                ].map(({ icon: Icon, label, style }) => (
                  <span
                    key={label}
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-2 py-1.5 font-sans text-[11px] font-semibold whitespace-nowrap shadow-sm transition-colors duration-300 sm:px-3.5 sm:py-2 sm:text-[12px] ${style}`}
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="hidden shrink-0 sm:block"
                    />

                    {label}
                  </span>
                ))}
              </div>

              <Link
                href="/coa"
                className="hero-testing-badge group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-2xl border border-primary/20 bg-linear-to-br from-white via-accent-light to-primary/10 p-1.5 pr-4 shadow-[0_3px_12px_rgba(0,0,0,0.035)] transition-colors duration-500 hover:border-primary/40 sm:gap-4 sm:p-2 sm:pr-5 mt-5"
              >
                {/* 5X Highlight */}
                <span className="flex h-14 min-w-[74px] shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary/15 to-primary/5 px-2.5 sm:h-16 sm:min-w-[84px] sm:px-3">
                  <span className="inline-block bg-linear-to-br from-primary to-primary-dark bg-clip-text py-1 font-heading text-[42px] font-extrabold leading-[1.2] tracking-[-0.04em] text-transparent sm:text-[48px]">
                    5X
                  </span>
                </span>

                {/* Testing Details */}
                <span className="text-left">
                  <span className="block font-heading text-base font-semibold leading-snug text-secondary sm:text-lg">
                    Quality Testing
                  </span>

                  <span className="mt-1 flex items-center gap-1.5 font-sans text-sm text-muted">
                    For every batch
                  </span>
                </span>
              </Link>

              <div className="flex w-full items-end justify-between gap-4 border-primary/10 pt-5">
                <div className="min-w-0 flex-1">
                  <Strengths
                    variants={variants}
                    index={variantIndex}
                    setIndex={changeVariant}
                  />
                </div>

                <p className="font-heading shrink-0 pb-1 text-right text-[clamp(20px,2vw,28px)] leading-none font-semibold tracking-tight whitespace-nowrap text-secondary tabular-nums">
                  {hasPrice ? money(totalPrice) : "Unavailable"}
                </p>
              </div>

              <Packs
                product={product}
                price={unitPrice}
                selectedPack={selectedPack}
                setSelectedPack={changePack}
                stock={variant?.inStock === false ? 0 : stock}
              />

              <div className="mt-6">
                <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
                  <div className="shrink-0">
                    <Quantity
                      value={quantity}
                      onChange={setQuantity}
                      max={maxQuantity}
                    />
                  </div>

                  <button
                    ref={addToCartRef}
                    type="button"
                    disabled={!canAdd}
                    onClick={handleAddToCart}
                    className="btn-primary h-10 min-w-0 flex-1 gap-2 px-3 text-[12px] sm:h-[52px] sm:gap-3 sm:px-5 sm:text-[13px]"
                  >
                    <ShoppingBag
                      size={17}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

                    {canAdd && (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-4 w-px shrink-0 bg-secondary/20"
                        />

                        <span className="font-bold tabular-nums">
                          {money(totalPrice)}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {cartMessage && (
                  <p
                    role="status"
                    className="mt-3 rounded-xl border border-primary/10 bg-accent-light px-4 py-3 font-sans text-[12px] font-semibold text-primary"
                  >
                    {cartMessage}
                  </p>
                )}

                <div className="mt-5">
                  <Assurance product={product} />
                </div>

                <div className="mt-8 border-t border-[#EEE7EF]">
                  <ProductAccordion title="Product Description" defaultOpen>
                    <p className="text-secondary/80">
                      {product.description ||
                        `${product.name} is intended for appropriate scientific and laboratory research.`}
                    </p>
                  </ProductAccordion>

                  <ProductAccordion title="Specifications">
                    <div className="overflow-hidden rounded-xl border border-primary/15">
                      <table className="w-full border-collapse text-left">
                        <tbody>
                          {specificationRows.map((row, index) => (
                            <tr
                              key={row.label}
                              className={
                                index % 2 === 0 ? "bg-accent-light" : "bg-white"
                              }
                            >
                              <th
                                scope="row"
                                className="w-1/2 border-b border-primary/10 px-4 py-4 text-sm font-medium text-secondary/80 sm:px-5"
                              >
                                {row.label}
                              </th>

                              <td className="border-b border-primary/10 px-4 py-4 text-right text-sm font-semibold break-words text-secondary sm:px-5">
                                {row.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </ProductAccordion>

                  <ProductAccordion title="Research Use">
                    <div className="rounded-xl border border-[#EEE7EF] p-4">
                      <div className="flex items-start gap-3">
                        <FileCheck2
                          size={20}
                          className="text-primary mt-0.5 shrink-0"
                        />

                        <div>
                          <h4 className="font-heading text-secondary text-[14px] font-bold">
                            For Research Use Only
                          </h4>

                          <p className="mt-2 text-sm text-secondary/80">
                            This product is supplied exclusively for appropriate
                            laboratory and in-vitro research activities.
                          </p>

                          <p className="mt-2 text-sm text-secondary/80">
                            Not intended for human consumption, clinical
                            administration, veterinary use, or diagnostic or
                            therapeutic purposes.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ProductAccordion>
                </div>

                <div className="mt-5 bg-[#FAF7FA] p-3 sm:p-6">
                  <div className="mx-auto w-full max-w-[700px] overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="relative aspect-[5/7] w-full md:hidden">
                      <Image
                        src="/assets-t/certificate-preview.png"
                        alt={`${product.name} Certificate of Analysis`}
                        fill
                        sizes="(max-width: 768px) 100vw, 700px"
                        className="object-contain"
                      />
                    </div>

                    <div className="relative hidden aspect-[5/7] w-full md:block">
                      <iframe
                        src={`${certificatePdf}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        title={`${product.name} Certificate of Analysis`}
                        className="absolute inset-0 h-full w-full border-0"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BestSeller
        currentProduct={product}
        title="Research"
        highlight="Compounds"
        description="Explore more compounds for your research."
      />

      <div
        data-sticky-cart={showStickyCart ? "visible" : "hidden"}
        className={`border-primary/10 fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[0_-8px_30px_rgba(1,17,59,0.08)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
          showStickyCart
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
        inert={!showStickyCart}
      >
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-muted truncate font-sans text-[11px]">
              {variant?.label} · {totalBottles} bottles
            </p>

            <p className="font-heading text-secondary text-xl">
              {hasPrice ? money(totalPrice) : "Unavailable"}
            </p>
          </div>

          <button
            type="button"
            disabled={!canAdd}
            onClick={handleAddToCart}
            className="btn-primary h-12 shrink-0 gap-2 px-4 text-xs sm:h-12 sm:gap-3 sm:px-5"
          >
            <ShoppingBag size={17} strokeWidth={1.8} className="shrink-0" />

            <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

            {canAdd && (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-px shrink-0 bg-secondary/20"
                />

                <span className="font-bold tabular-nums">
                  {money(totalPrice)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
