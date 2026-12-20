"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useQualityTier, type QualityTier } from "@/hooks/useQualityTier";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export interface ScrollToOptions {
  offset?: number;
  duration?: number;
}

export interface SmoothScrollContextValue {
  tier: QualityTier;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions,
  ) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  tier: "medium",
  scrollTo: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const tier = useQualityTier();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.dataset.qualityTier = tier;

    if (tier === "fallback") {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: tier === "high" ? 0.09 : 0.12,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    const handleTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      gsap.ticker.remove(handleTick);
      gsap.ticker.lagSmoothing(1000, 16);
      lenis.off("scroll", handleScroll);
      lenis.destroy();

      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [tier]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const offset = options?.offset ?? 0;
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: options?.duration ?? (tier === "high" ? 1.2 : 0.9),
        });
        return;
      }

      if (typeof window === "undefined") {
        return;
      }

      const behavior: ScrollBehavior =
        tier === "fallback" ? "auto" : "smooth";

      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior });
        return;
      }

      const element =
        typeof target === "string" ? document.querySelector(target) : target;

      if (element instanceof HTMLElement) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior });
      }
    },
    [tier],
  );

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({ tier, scrollTo }),
    [tier, scrollTo],
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
