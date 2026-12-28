"use client";

import { useEffect, useRef, useState } from "react";

const FULL_TEXT = "We build the systems of tomorrow.";
const SPLIT_INDEX = "We build the ".length;

/**
 * Renders the complete H1 text during SSR so search crawlers, AI engines,
 * and Core Web Vitals (LCP) index the full headline immediately at 0ms,
 * while preserving the signature typewriter reveal on interactive clients.
 */
export function HeroTypewriter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayed, setDisplayed] = useState(FULL_TEXT);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    let iv: ReturnType<typeof setInterval> | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let hasPlayedInitial = false;

    const runAnimation = () => {
      if (iv) clearInterval(iv);
      if (timer) clearTimeout(timer);
      let i = 0;
      setDisplayed("");
      timer = setTimeout(() => {
        iv = setInterval(() => {
          i++;
          setDisplayed(FULL_TEXT.slice(0, i));
          if (i >= FULL_TEXT.length && iv) {
            clearInterval(iv);
          }
        }, 55);
      }, 160);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          runAnimation();
          hasPlayedInitial = true;
        } else if (hasPlayedInitial) {
          if (iv) clearInterval(iv);
          if (timer) clearTimeout(timer);
          setDisplayed(FULL_TEXT);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (iv) clearInterval(iv);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const normalText = displayed.slice(0, SPLIT_INDEX);
  const highlightedText = displayed.slice(SPLIT_INDEX);

  return (
    <div ref={containerRef}>
      <h1
        aria-label="We build the systems of tomorrow — Custom Business Software, Workflow Automation and Client Portals by African Creators"
        className="min-h-[112px] md:min-h-[156px] lg:min-h-[184px] text-5xl md:text-7xl lg:text-8xl font-sans font-extrabold leading-[1.05] tracking-tight text-balance"
      >
        <span className="text-foreground">{normalText}</span>
        {highlightedText && (
          <span className="text-primary text-glow-primary font-serif italic">
            {highlightedText}
          </span>
        )}
        <span
          aria-hidden="true"
          className="inline-block w-[4px] h-[44px] md:h-[64px] lg:h-[78px] bg-primary ml-2 align-middle animate-pulse rounded-sm"
        />
      </h1>
    </div>
  );
}
