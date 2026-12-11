"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  options?: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  compact?: boolean;
  triggerClassName?: string;
  dropdownClassName?: string;
  openUp?: boolean;
}

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  className = "",
  disabled = false,
  compact = false,
  triggerClassName = "",
  dropdownClassName = "",
  openUp = false,
}: CustomSelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const listboxId = `${selectId}-options`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selected = options.find((option) => option.value === value);

  /* Close when clicking outside */

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClick);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
    };
  }, [open]);

  /* Keep active option visible */

  useEffect(() => {
    if (open && activeIndex >= 0) {
      optionRefs.current[activeIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [open, activeIndex]);

  const openDropdown = () => {
    if (disabled) return;

    const selectedIndex = options.findIndex((option) => option.value === value);

    setActiveIndex(
      selectedIndex >= 0 ? selectedIndex : options.length ? 0 : -1
    );

    setOpen(true);
  };

  const handleSelect = (option: SelectOption) => {
    onChange?.({
      target: { value: option.value },
    });

    setOpen(false);
    triggerRef.current?.focus();
  };

  /* Keyboard Navigation */

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        if (!open) {
          openDropdown();
        } else {
          setActiveIndex((previous) =>
            Math.min(previous + 1, options.length - 1)
          );
        }

        break;

      case "ArrowUp":
        event.preventDefault();

        if (!open) {
          openDropdown();
        } else {
          setActiveIndex((previous) => Math.max(previous - 1, 0));
        }

        break;

      case "Enter":
      case " ":
        event.preventDefault();

        if (!open) {
          openDropdown();
        } else if (options[activeIndex]) {
          handleSelect(options[activeIndex]);
        }

        break;

      case "Home":
        if (open && options.length) {
          event.preventDefault();
          setActiveIndex(0);
        }

        break;

      case "End":
        if (open && options.length) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }

        break;

      case "Escape":
        setOpen(false);
        break;

      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative min-w-0 ${open ? "z-50" : ""} ${className}`}
    >
      {/* Select Trigger */}

      <button
        ref={triggerRef}
        id={selectId}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={
          open && activeIndex >= 0
            ? `${selectId}-option-${activeIndex}`
            : undefined
        }
        onKeyDown={handleKeyDown}
        onClick={() => {
          if (open) {
            setOpen(false);
          } else {
            openDropdown();
          }
        }}
        className={`group flex w-full items-center justify-between border text-left font-sans font-medium outline-none transition-[background-color,border-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50 ${
          compact
            ? "gap-2 rounded-full px-3 py-1.5 text-xs"
            : "h-12 gap-3 rounded-xl px-4 text-sm"
        } ${
          open
            ? "border-primary/50 bg-primary/5 ring-2 ring-primary/10"
            : "border-border bg-linear-to-br from-white to-accent-light hover:border-primary/35"
        } ${selected ? "text-secondary" : "text-muted"} ${triggerClassName}`}
      >
        <span className="min-w-0 truncate">
          {selected?.label || placeholder}
        </span>

        {/* Chevron */}

        <span
          className={`flex shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
            compact ? "size-5" : "size-7"
          } ${
            open
              ? "bg-primary/15 text-primary-dark"
              : "bg-primary/5 text-primary-dark group-hover:bg-primary/10"
          }`}
        >
          <ChevronDown
            size={compact ? 13 : 16}
            strokeWidth={1.8}
            aria-hidden="true"
            className={`transition-transform duration-300 motion-reduce:transition-none ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {/* Dropdown */}

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={placeholder}
          className={`custom-select-dropdown absolute right-0 z-50 max-h-64 overflow-y-auto overscroll-contain rounded-2xl border border-primary/15 bg-white p-1.5 shadow-[0_8px_30px_rgba(0,127,156,0.08)] ${
            openUp
              ? "custom-select-up bottom-full mb-2"
              : "custom-select-down top-full mt-2"
          } ${compact ? "w-48" : "left-0"} ${dropdownClassName}`}
        >
          {options.length ? (
            options.map((option, index) => {
              const selectedOption = option.value === value;
              const active = index === activeIndex;

              return (
                <button
                  ref={(element) => {
                    optionRefs.current[index] = element;
                  }}
                  key={option.value}
                  id={`${selectId}-option-${index}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={selectedOption}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelect(option)}
                  className={`group/option relative flex min-h-10 w-full items-center justify-between gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-left font-sans text-sm outline-none transition-colors duration-200 ${
                    selectedOption
                      ? "bg-linear-to-r from-primary/15 to-primary/5 font-semibold text-primary-dark"
                      : active
                        ? "bg-accent-light text-primary-dark"
                        : "text-secondary hover:bg-accent-light"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {/* Selected Indicator */}

                    <span
                      aria-hidden="true"
                      className={`size-1.5 shrink-0 rounded-full transition-colors duration-200 ${
                        selectedOption
                          ? "bg-primary"
                          : "bg-primary/15 group-hover/option:bg-primary/50"
                      }`}
                    />

                    <span className="wrap-break-word">{option.label}</span>
                  </span>

                  {/* Selected Check */}

                  {selectedOption && (
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-dark">
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })
          ) : (
            <p className="px-3 py-4 text-center text-sm text-muted">
              No options available.
            </p>
          )}
        </div>
      )}

      <style jsx>{`
        .custom-select-down {
          transform-origin: top center;
          animation: selectDown 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .custom-select-up {
          transform-origin: bottom center;
          animation: selectUp 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .custom-select-dropdown {
          scrollbar-width: thin;
          scrollbar-color: var(--color-primary) transparent;
        }

        @keyframes selectDown {
          from {
            opacity: 0;
            transform: translateY(-6px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes selectUp {
          from {
            opacity: 0;
            transform: translateY(6px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .custom-select-down,
          .custom-select-up {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
