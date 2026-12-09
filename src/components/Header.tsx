"use client";

import { type CSSProperties, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  UserRound,
  FlaskConical,
  ChevronRight,
  ShoppingBasket,
} from "lucide-react";
import { Gift, ArrowRight, Sparkles } from "lucide-react";

import { useCart } from "@/context/CartContext";
import HeaderSearch from "./HeaderSearch";

const navLinks = [
  { name: "Shop", href: "/shop" },
  { name: "COA", href: "/coa" },
  { name: "Partner Program", href: "/partner-program" },
  { name: "Track Order", href: "/track-order" },
];

function AnnouncementBar() {
  const discounts = [
    { quantity: "Buy 2", discount: "5%" },
    { quantity: "Buy 3–4", discount: "10%" },
    { quantity: "Buy 5–9", discount: "15%" },
    { quantity: "Buy 10+", discount: "20%" },
  ];

  function AnnouncementContent({ duplicate = false }) {
    return (
      <div
        aria-hidden={duplicate || undefined}
        className="flex shrink-0 items-center gap-6 whitespace-nowrap px-5 xl:gap-8"
      >
        {/* Main Promotional Offer */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="announcement-gift flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/80 text-secondary shadow-sm">
            <Gift size={20} strokeWidth={1.7} />
          </div>

          <div className="flex flex-col gap-0.5">
            <strong className="font-heading text-sm leading-tight font-bold text-secondary">
              Unlock up to 20% OFF
            </strong>
          </div>
        </div>

        {/* Discount Tiers */}
        <div className="flex shrink-0 items-center gap-2">
          {discounts.map((item, index) => (
            <div
              key={item.quantity}
              className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 ${
                index === discounts.length - 1
                  ? "border-secondary bg-secondary text-white"
                  : "border-white/60 bg-white/55 text-secondary"
              }`}
            >
              <span className="font-sans text-[13px] font-semibold">
                {item.quantity}
              </span>

              <span
                aria-hidden="true"
                className="h-3 w-px bg-current opacity-20"
              />

              <strong className="font-sans text-xs font-bold">
                {item.discount} OFF
              </strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside
      aria-label="Volume discount promotion"
      className="relative isolate w-full overflow-hidden border-b border-primary/30 bg-linear-to-r from-primary-light via-primary to-primary-light py-2"
    >
      {/* Animated Campaign Background */}
      <div
        aria-hidden="true"
        className="announcement-pattern pointer-events-none absolute inset-0 -z-10"
      />

      {/* Soft Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.5),transparent_75%)]"
      />

      {/* Desktop — Static Banner */}
      <div className="mx-auto hidden max-w-7xl items-center justify-center xl:flex">
        <AnnouncementContent />
      </div>

      {/* Mobile & Tablet — Scrolling Banner */}
      <div className="announcement-viewport relative overflow-hidden xl:hidden">
        <div className="announcement-banner-track flex w-max items-center">
          <AnnouncementContent />
          <AnnouncementContent duplicate />
        </div>
      </div>

      <style jsx global>{`
        .announcement-pattern {
          background-image: repeating-linear-gradient(
            -45deg,
            transparent 0px,
            transparent 24px,
            rgb(255 255 255 / 12%) 24px,
            rgb(255 255 255 / 12%) 36px
          );

          background-size: 102px 102px;
          animation: announcement-pattern-flow 12s linear infinite;
        }

        .announcement-gift {
          animation: announcement-gift-float 3s ease-in-out infinite;
        }

        .announcement-banner-track {
          animation: announcement-banner-scroll 24s linear infinite;
          will-change: transform;
        }

        .announcement-viewport:hover .announcement-banner-track,
        .announcement-viewport:focus-within .announcement-banner-track {
          animation-play-state: paused;
        }

        @keyframes announcement-pattern-flow {
          to {
            background-position: 102px 0;
          }
        }

        @keyframes announcement-gift-float {
          0%,
          100% {
            transform: translateY(0) rotate(0);
          }

          50% {
            transform: translateY(-2px) rotate(-7deg);
          }
        }

        @keyframes announcement-banner-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-pattern,
          .announcement-gift,
          .announcement-banner-track {
            animation: none;
          }

          .announcement-viewport {
            overflow-x: auto;
          }
        }
      `}</style>
    </aside>
  );
}

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

function MobileSidebar({ open, onClose, pathname }: MobileSidebarProps) {
  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] lg:hidden ${
        open ? "visible" : "invisible delay-300"
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex w-[min(340px,90vw)] flex-col bg-white shadow-xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EEE6EF] px-5 py-4">
          <Link href="/" onClick={onClose} aria-label="Spectrum home">
            <Image
              src="/assets-t/t2-logo.png"
              alt="T² Research Labs"
              width={160}
              height={55}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="text-primary hover:bg-primary flex size-9 items-center justify-center rounded-full bg-[#E3F2FF] transition-colors hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <nav
          aria-label="Sidebar navigation"
          className="flex-1 overflow-y-auto px-4 py-5"
        >
          <p className="mb-3 px-3 text-xs font-bold tracking-[0.12em] text-muted uppercase">
            Navigation
          </p>

          <div className="space-y-1">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-sans text-sm font-semibold transition-colors ${
                    active
                      ? "text-white bg-secondary"
                      : "hover:text-primary text-[#514653]"
                  }`}
                >
                  {link.name}
                  <ChevronRight
                    size={17}
                    className={active ? "text-white" : "text-[#B6A7BA]"}
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 border-t border-[#EEE6EF] pt-5">
            <p className="mb-3 px-3 text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Account
            </p>

            <Link
              href="/account"
              onClick={onClose}
              className="hover:text-primary flex items-center gap-3 rounded-xl px-4 py-3.5 text-[14px] font-semibold text-[#514653] transition-colors hover:bg-[#FAF5FB]"
            >
              <UserRound size={19} />
              My Account
              <ChevronRight size={17} className="ml-auto text-[#B6A7BA]" />
            </Link>
          </div>
        </nav>

        <div className="border-t border-[#EEE6EF] px-5 py-4">
          <p className="flex items-center gap-2 text-xs text-muted">
            <FlaskConical size={15} className="text-primary" />
            For laboratory research use only
          </p>
        </div>
      </aside>
    </div>
  );
}

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frameId: number | null = null;

    function updateHeader() {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY;

      setScrolled(currentY > 80);

      if (currentY <= 80) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(difference) >= 10) {
        setHidden(difference > 0);
        lastY = currentY;
      }

      frameId = null;
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(updateHeader);
    }

    updateHeader();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setHidden(false);
  }, [pathname]);

  const isHidden = hidden && !menuOpen && !searchOpen;

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--gallery-sticky-top",
      isHidden ? "24px" : "90px"
    );

    return () => {
      document.documentElement.style.removeProperty("--gallery-sticky-top");
    };
  }, [isHidden]);

  return (
    <>
      <AnnouncementBar />

      <header
        className={`smart-header sticky top-0 z-50 w-full border-b ${
          isHidden ? "smart-header-hidden" : ""
        } ${
          scrolled
            ? "border-white/40 bg-white/25 shadow-[0_10px_40px_rgba(7,59,104,0.10)] backdrop-blur-[24px] backdrop-saturate-150"
            : "border-[#E2EDF2] bg-white shadow-none backdrop-blur-none"
        }`}
      >
        <div
          className={`mx-auto grid max-w-[1360px] grid-cols-[1fr_auto] items-center gap-4 px-4 transition-[padding] duration-300 ease-in-out sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10 ${scrolled ? "py-1" : "py-2"} `}
        >
          <Link
            href="/"
            aria-label="T² Research Labs home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/assets-t/t2-logo.png"
              alt="T² Research Labs"
              width={200}
              height={65}
              priority
              className="h-12 w-auto origin-left object-contain transition-[height] duration-300 ease-in-out sm:h-14"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-7 lg:flex xl:gap-10"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group text-md relative font-sans font-medium whitespace-nowrap transition-colors duration-300 ${
                    active
                      ? "text-primary"
                      : "hover:text-primary-dark text-[#514654]"
                  }`}
                >
                  {link.name}

                  <span
                    className={`bg-secondary absolute -bottom-2 left-0 h-[2px] rounded-full transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end">
            <button
              type="button"
              data-header-search-trigger
              onClick={() => {
                setSearchOpen((current) => !current);
                setMenuOpen(false);
              }}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls="header-search"
              className="text-primary-dark relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            <Link
              href="/account"
              aria-label="My account"
              className="text-primary-dark relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              <UserRound size={21} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="text-primary-dark relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              <ShoppingBasket size={21} strokeWidth={1.8} />

              {cartCount > 0 && (
                <span className="bg-secondary absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-sans text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(true);
                setSearchOpen(false);
              }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="text-primary-dark flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:bg-[#E3F2FF] sm:h-11 sm:w-11 lg:hidden"
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />

      <style jsx global>{`
        @keyframes spectrum-announcement-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .announcement-track {
          animation: spectrum-announcement-scroll 45s linear infinite;
          will-change: transform;
        }

        @media (max-width: 640px) {
          .announcement-track {
            animation-duration: 35s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-track {
            animation: none;
          }
        }
        .smart-header {
          transform: translate3d(0, 0, 0);

          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.35s ease,
            backdrop-filter 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .smart-header-hidden {
          transform: translate3d(0, -110%, 0);
          pointer-events: none;
        }

        .smart-header:has(:focus-visible) {
          transform: translate3d(0, 0, 0);
          pointer-events: auto;
        }

        @media (prefers-reduced-motion: reduce) {
          .smart-header {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
