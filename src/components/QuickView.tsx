"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { FlaskConical, Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

export default function QuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [cartError, setCartError] = useState("");
  const titleId = useId();
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const variant = product.variants[selectedVariant];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const hasPrice = variant?.price != null;
  const unitPrice = hasPrice ? Number(variant.price) : 0;

  const bundleActive = Boolean(pack && packSize > 1 && quantity >= packSize);
  const discount = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discount) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const inStock = variant?.inStock !== false && stock > 0 && quantity <= stock;

  const canAdd =
    hasPrice && Number.isFinite(unitPrice) && unitPrice >= 0 && inStock;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  useEffect(() => {
    setQuantity(packSize);
  }, [selectedVariant, packSize]);

  const handleAddToCart = () => {
    if (!canAdd) return;

    try {
      setCartError("");

      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      onClose();
    } catch (error) {
      setCartError(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1B1020]/65 p-2 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[95dvh] w-full max-w-5xl overflow-y-auto rounded-[22px] bg-white p-2 shadow-2xl sm:p-4 lg:rounded-[26px]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="text-white hover:bg-primary absolute top-5 right-5 z-30 flex size-10 items-center justify-center rounded-full bg-secondary shadow-sm transition-all duration-300 hover:text-white sm:top-4 sm:right-4"
        >
          <X size={20} />
        </button>

        <div className="grid gap-3 md:grid-cols-[40%_minmax(0,1fr)]">
          <div className="relative flex min-h-48 flex-col overflow-hidden rounded-[20px] border border-[#EEE7F0] bg-[#FBF9FC] sm:min-h-[340px] md:min-h-[440px]">
            <div className="relative flex flex-1 items-center justify-center p-5 sm:p-8">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              ) : (
                <FlaskConical
                  size={85}
                  strokeWidth={1}
                  className="text-primary/30"
                />
              )}
            </div>

            <div className="absolute bottom-4 left-4 z-10">
              <span className="text-white inline-flex items-center gap-2 rounded-full border border-[#E8DEEA] bg-primary px-3 py-2 font-sans text-[10px] font-semibold tracking-wider uppercase">
                <FlaskConical size={14} />
                Research Use Only
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col rounded-[20px] p-3 sm:p-4 md:p-5">
            <div className="pr-10">
              <h2
                id={titleId}
                className="font-heading text-secondary mt-1 text-[25px] leading-[1.1] font-bold tracking-[-0.05em] sm:text-[30px]"
              >
                {product.name}
              </h2>
            </div>

            <div className="my-2 h-px w-full bg-[#F0EAF1]" />

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-muted w-[70px] shrink-0 font-sans text-xs font-semibold tracking-[0.12em] uppercase">
                Strength
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {product.variants.map((item, index) => {
                  const selected = selectedVariant === index;

                  return (
                    <button
                      key={item.id || index}
                      type="button"
                      disabled={item.inStock === false}
                      onClick={() => setSelectedVariant(index)}
                      aria-pressed={selected}
                      className={`inline-flex h-[30px] shrink-0 items-center justify-center rounded-full border px-2.5 text-xs leading-none font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:h-8 sm:px-3 sm:text-[13px] ${
                        selected
                          ? "border-secondary bg-secondary text-white shadow-sm"
                          : "border-primary/20 bg-white text-dark hover:border-secondary/50 hover:bg-primary/5"
                      } disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-2 h-px w-full bg-[#F0EAF1]" />

            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#817586] uppercase">
                Bundle & Save
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-7 pt-2 sm:gap-x-4 md:grid-cols-4">
              {PACK_OPTIONS.map((item, index) => {
                const selected = selectedPack === item.quantity;
                const unavailable =
                  variant?.inStock === false || item.quantity > stock;
                const bottleCount = Math.min(item.quantity, 6);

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
                  Math.round(
                    unitPrice * (1 - item.discountPercent / 100) * 100
                  ) / 100;

                return (
                  <button
                    key={item.quantity}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selected}
                    onClick={() => setSelectedPack(item.quantity)}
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
                      {item.discountPercent > 0
                        ? `SAVE ${item.discountPercent}%`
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
                      {item.label}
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

            <div className="mt-auto pt-5">
              <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
                {/* Quantity Selector */}
                <div className="flex h-11 shrink-0 items-center rounded-full border border-primary/20 bg-accent-light/50 px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-primary-dark transition-colors duration-300 hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Minus size={15} />
                  </button>

                  <span className="w-7 text-center text-sm font-semibold text-dark">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                    disabled={variant?.inStock === false || quantity >= stock}
                    aria-label="Increase quantity"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-primary-dark transition-colors duration-300 hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAdd}
                  className="btn-primary h-11 min-w-0 flex-1 gap-3 px-4 sm:h-11 sm:px-4"
                >
                  {!inStock ? (
                    "Out of Stock"
                  ) : !hasPrice ? (
                    "Unavailable"
                  ) : (
                    <>
                      <span>Add to Cart</span>

                      <span
                        className="h-4 w-px bg-white/30"
                        aria-hidden="true"
                      />

                      <span className="font-semibold">
                        {formatMoney(totalPrice)}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Cart Error */}
              {cartError && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {cartError}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
