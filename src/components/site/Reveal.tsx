import { useEffect, useRef, useState, type ReactNode } from "react";

function delayClass(delay: number) {
  if (delay >= 180) return "echo-delay-3";
  if (delay >= 110) return "echo-delay-2";
  if (delay > 0) return "echo-delay-1";
  return "";
}

/**
 * Progressive section reveal: content always renders readable (>= 0.92 opacity) on initial paint
 * and triggers a CSS @keyframes transform/opacity glide when entering the viewport (or at load
 * when `immediate` is set). Uses classes only so strict style-src-attr 'none' CSP holds.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "run">(immediate ? "run" : "idle");

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("run");
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setPhase("run");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setPhase("run");
        observer.disconnect();
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const stateClass =
    phase === "run" ? `echo-reveal-run ${delayClass(delay)}` : "echo-reveal-pending";

  return (
    <div ref={ref} className={`${stateClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
