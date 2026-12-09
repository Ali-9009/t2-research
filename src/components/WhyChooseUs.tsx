"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

const features = [
  {
    number: "01",
    title: "≥99% Purity",
    description:
      "Verified purity through analytical testing and strict quality standards.",
    icon: "/icons/content.json",
  },
  {
    number: "02",
    title: "5X Quality Testing",
    description:
      "Five rounds of testing for every batch to maintain consistent quality.",
    icon: "/icons/network.json",
  },
  {
    number: "03",
    title: "24/7 Support",
    description:
      "Dedicated assistance with product inquiries and order-related questions.",
    icon: "/icons/support.json",
  },
  {
    number: "04",
    title: "US Lab Verified",
    description:
      "Independent laboratory testing with transparent batch-specific COAs.",
    icon: "/icons/verified.json",
  },
  {
    number: "05",
    title: "Secure Delivery",
    description:
      "Protective packaging with reliable delivery across the United States.",
    icon: "/icons/world.json",
  },
  {
    number: "06",
    title: "Same-Day Dispatch",
    description:
      "Prompt processing and dependable shipping for all eligible orders.",
    icon: "/icons/truck.json",
  },
];

type TrailPoint = {
  x: number;
  y: number;
  time: number;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  time: number;
};

function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const parent = canvas.parentElement;
    const context = canvas.getContext("2d");

    if (!parent || !context) return;

    const card = parent;
    const ctx = context;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (motionQuery.matches || !pointerQuery.matches) return;

    /* ========================================
       TRAIL CONFIGURATION
    ======================================== */

    const THREAD_COUNT = 24;
    const MAX_TRAIL_LENGTH = 350;
    const TRAIL_LIFETIME = 380;
    const PARTICLE_LIFETIME = 400;

    const CURSOR_OFFSET_X = 11;
    const CURSOR_OFFSET_Y = 15;

    const THREAD_SPREAD = 22;

    const styles = getComputedStyle(card);

    const primary =
      styles.getPropertyValue("--color-primary").trim() || "#0dc3ea";

    const primaryDark =
      styles.getPropertyValue("--color-primary-dark").trim() || "#007f9c";

    const points: TrailPoint[] = [];
    const particles: Particle[] = [];

    let width = 0;
    let height = 0;

    let frame = 0;
    let previousTime = 0;
    let lastMovement = 0;
    let lastEmission = 0;
    let active = false;

    /* ========================================
       RESPONSIVE CANVAS
    ======================================== */

    function resize() {
      width = card.clientWidth;
      height = card.clientHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(card);

    /* ========================================
       LIMIT TRAIL LENGTH & LIFETIME
    ======================================== */

    function getVisibleTrail(now: number) {
      const visible: TrailPoint[] = [];

      let totalLength = 0;

      for (let i = points.length - 1; i >= 0; i--) {
        const point = points[i];

        // Remove old movement history quickly.
        if (now - point.time >= TRAIL_LIFETIME) break;

        if (visible.length === 0) {
          visible.push(point);
          continue;
        }

        const previous = visible[visible.length - 1];

        const dx = point.x - previous.x;
        const dy = point.y - previous.y;

        const distance = Math.hypot(dx, dy);

        if (distance < 0.5) continue;

        if (totalLength + distance > MAX_TRAIL_LENGTH) {
          const remaining = MAX_TRAIL_LENGTH - totalLength;
          const ratio = remaining / distance;

          visible.push({
            x: previous.x + dx * ratio,
            y: previous.y + dy * ratio,
            time: previous.time + (point.time - previous.time) * ratio,
          });

          break;
        }

        visible.push(point);
        totalLength += distance;
      }

      return visible;
    }

    /* ========================================
       CURVED PATH
    ======================================== */

    function drawPath(path: TrailPoint[]) {
      if (path.length < 2) return;

      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);

      for (let i = 1; i < path.length - 1; i++) {
        const current = path[i];
        const next = path[i + 1];

        ctx.quadraticCurveTo(
          current.x,
          current.y,
          (current.x + next.x) / 2,
          (current.y + next.y) / 2
        );
      }

      const tail = path[path.length - 1];

      ctx.lineTo(tail.x, tail.y);
    }

    /* ========================================
       MULTI-STRAND SILK EFFECT
    ======================================== */

    function drawThreads(trail: TrailPoint[], opacity: number, now: number) {
      if (trail.length < 2 || opacity <= 0.01) return;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      /* Soft atmospheric glow */

      ctx.save();

      ctx.globalAlpha = opacity * 0.07;
      ctx.strokeStyle = primary;
      ctx.lineWidth = 18;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 16;

      drawPath(trail);
      ctx.stroke();

      ctx.restore();

      /* Individual flowing threads */

      for (let thread = 0; thread < THREAD_COUNT; thread++) {
        const position = (thread / (THREAD_COUNT - 1)) * 2 - 1;

        const threadPath = trail.map((point, index) => {
          const progress = index / (trail.length - 1);

          const previous = trail[Math.max(0, index - 1)];

          const next = trail[Math.min(trail.length - 1, index + 1)];

          const dx = next.x - previous.x;
          const dy = next.y - previous.y;

          const distance = Math.max(Math.hypot(dx, dy), 1);

          // Perpendicular direction for natural thread separation.
          const normalX = -dy / distance;
          const normalY = dx / distance;

          // Narrow at the cursor, wider through the middle.
          const spread =
            Math.pow(Math.sin(progress * Math.PI), 0.85) * THREAD_SPREAD;

          // Subtle independent silk movement.
          const wave =
            Math.sin(now * 0.008 + progress * 7 + thread * 0.55) *
            spread *
            0.13;

          const offset = position * spread + wave;

          return {
            x: point.x + normalX * offset,
            y: point.y + normalY * offset,
            time: point.time,
          };
        });

        const centerStrength = 1 - Math.abs(position);

        ctx.save();

        ctx.globalAlpha = opacity * (0.2 + centerStrength * 0.48);

        ctx.strokeStyle = thread % 4 === 0 ? primaryDark : primary;

        ctx.lineWidth = 0.7 + centerStrength * 1.4;

        // Only selected threads glow.
        if (thread % 4 === 0) {
          ctx.shadowColor = primary;
          ctx.shadowBlur = 7;
        }

        drawPath(threadPath);
        ctx.stroke();

        ctx.restore();
      }

      /* Rich central luminous layers */

      ctx.save();

      ctx.globalAlpha = opacity * 0.35;
      ctx.strokeStyle = primaryDark;
      ctx.lineWidth = 4;

      drawPath(trail);
      ctx.stroke();

      ctx.globalAlpha = opacity * 0.85;
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 8;

      drawPath(trail);
      ctx.stroke();

      // Fine glass highlight.
      ctx.globalAlpha = opacity * 0.7;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 0.8;
      ctx.shadowBlur = 0;

      drawPath(trail);
      ctx.stroke();

      ctx.restore();
    }

    /* ========================================
       GENTLE PARTICLES FROM THE TAIL
    ======================================== */

    function releaseParticles(tail: TrailPoint, now: number) {
      if (particles.length >= 30) return;

      for (let i = 0; i < 2; i++) {
        particles.push({
          x: tail.x + (Math.random() - 0.5) * 10,
          y: tail.y + (Math.random() - 0.5) * 5,
          vx: (Math.random() - 0.5) * 18,
          vy: 20 + Math.random() * 25,
          size: 0.8 + Math.random() * 1.5,
          time: now,
        });
      }
    }

    function drawParticles(now: number, dt: number) {
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];

        const age = now - particle.time;
        const life = 1 - age / PARTICLE_LIFETIME;

        if (life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;

        particle.vy += 30 * dt;

        ctx.save();

        ctx.globalAlpha = life * 0.65;
        ctx.fillStyle = primary;
        ctx.shadowColor = primary;
        ctx.shadowBlur = 4;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size * (0.5 + life * 0.5),
          0,
          Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
      }
    }

    /* ========================================
       ANIMATION LOOP
    ======================================== */

    function animate(now: number) {
      const dt = Math.min((now - (previousTime || now)) / 1000, 0.032);

      previousTime = now;

      ctx.clearRect(0, 0, width, height);

      // Remove expired points permanently.
      while (points.length > 0 && now - points[0].time >= TRAIL_LIFETIME) {
        points.shift();
      }

      const idleTime = now - lastMovement;

      // Quick fade instead of waiting for a spring to settle.
      const opacity = Math.max(0, 1 - idleTime / TRAIL_LIFETIME);

      const trail = getVisibleTrail(now);

      if (trail.length > 1 && opacity > 0.01) {
        drawThreads(trail, opacity, now);

        // Emit exclusively from the oldest visible trailing end.
        if (active && idleTime < 165 && now - lastEmission > 32) {
          const tail = trail[trail.length - 1];

          releaseParticles(tail, now);

          lastEmission = now;
        }
      }

      drawParticles(now, dt);

      if ((trail.length > 1 && opacity > 0.01) || particles.length > 0) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
        previousTime = 0;

        ctx.clearRect(0, 0, width, height);
      }
    }

    /* ========================================
       POINTER INTERACTION
    ======================================== */

    function getPosition(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();

      return {
        x: ((event.clientX - rect.left) / rect.width) * width + CURSOR_OFFSET_X,

        y:
          ((event.clientY - rect.top) / rect.height) * height + CURSOR_OFFSET_Y,
      };
    }

    function handleEnter(event: PointerEvent) {
      if (event.pointerType !== "mouse" || motionQuery.matches) {
        return;
      }

      active = true;

      // Never reuse movement history from previous hovers.
      points.length = 0;
      particles.length = 0;

      const position = getPosition(event);
      const now = performance.now();

      points.push({
        ...position,
        time: now,
      });

      lastMovement = now;
    }

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || motionQuery.matches || !active) {
        return;
      }

      const now = performance.now();
      const position = getPosition(event);

      const previous = points[points.length - 1];

      if (
        previous &&
        now - previous.time < TRAIL_LIFETIME &&
        Math.hypot(position.x - previous.x, position.y - previous.y) < 1
      ) {
        return;
      }

      // Prevent connecting a new movement to an expired trail.
      if (previous && now - previous.time >= TRAIL_LIFETIME) {
        points.length = 0;
      }

      points.push({
        ...position,
        time: now,
      });

      if (points.length > 80) {
        points.shift();
      }

      lastMovement = now;

      if (!frame) {
        previousTime = 0;
        frame = requestAnimationFrame(animate);
      }
    }

    function handleLeave() {
      active = false;

      // Accelerate disappearance when leaving the card.
      const now = performance.now();

      lastMovement = Math.min(lastMovement, now - 100);

      points.forEach((point) => {
        point.time = Math.min(point.time, now - 100);
      });

      particles.forEach((particle) => {
        particle.time = Math.min(particle.time, now - 100);
      });
    }

    function handleMotionChange() {
      if (!motionQuery.matches) return;

      active = false;

      cancelAnimationFrame(frame);

      frame = 0;
      previousTime = 0;

      points.length = 0;
      particles.length = 0;

      ctx.clearRect(0, 0, width, height);
    }

    card.addEventListener("pointerenter", handleEnter);
    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", handleLeave);

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(frame);

      observer.disconnect();

      card.removeEventListener("pointerenter", handleEnter);
      card.removeEventListener("pointermove", handleMove);
      card.removeEventListener("pointerleave", handleLeave);

      motionQuery.removeEventListener("change", handleMotionChange);

      points.length = 0;
      particles.length = 0;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 size-full motion-reduce:hidden"
    />
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="h-full min-w-0"
    >
      <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.025)] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] motion-reduce:transform-none sm:p-6 lg:p-7">
        {/* Soft Hover Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-white via-white to-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Magical Multi-Strand Cursor */}
        <CursorTrail />

        {/* Animated Accent Line */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-primary-dark via-primary to-primary-light transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />

        {/* Animated Icon */}
        <div className="relative flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-accent-light shadow-[inset_0_1px_3px_rgba(255,255,255,0.8)] transition-colors duration-500 group-hover:bg-accent sm:size-16 sm:rounded-2xl">
          <lord-icon
            src={feature.icon}
            trigger="loop"
            delay="2500"
            colors="primary:#007f9c,secondary:#0dc3ea"
            aria-hidden="true"
            className="size-8 sm:size-11"
          />
        </div>

        {/* Content */}
        <div className="mt-4 flex flex-1 flex-col sm:mt-5">
          <h3 className="font-heading text-base font-semibold leading-snug text-secondary transition-colors duration-300 group-hover:text-primary-dark sm:text-xl">
            {feature.title}
          </h3>

          <p className="mt-2 font-sans text-sm leading-relaxed text-muted sm:text-[15px] sm:leading-[1.7]">
            {feature.description}
          </p>
        </div>
      </article>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden bg-linear-to-br from-accent-light via-white to-primary/10 px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2 id="why-title" data-aos="fade-up" className="section-heading">
            The T² <span className="text-primary">Difference.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-2xl font-sans text-md leading-relaxed text-muted md:text-xl"
          >
            Committed to quality, transparency, and scientific discovery.
          </p>
        </header>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
