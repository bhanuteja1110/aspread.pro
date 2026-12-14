"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";

export interface PerformanceTierState {
  isDesktopFinePointer: boolean;
  isMobileViewport: boolean;
  prefersReducedMotion: boolean;
  /** True only on non-reduced-motion desktop fine-pointer devices */
  allowRichMotion: boolean;
  scrollTo: (target: string | number) => void;
}

const PerformanceContext = createContext<PerformanceTierState>({
  isDesktopFinePointer: false,
  isMobileViewport: true,
  prefersReducedMotion: false,
  allowRichMotion: false,
  scrollTo: () => {},
});

export function usePerformanceTier(): PerformanceTierState {
  return useContext(PerformanceContext);
}

export function PerformanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [tier, setTier] = useState<{
    isDesktopFinePointer: boolean;
    isMobileViewport: boolean;
    prefersReducedMotion: boolean;
  }>({
    isDesktopFinePointer: false,
    isMobileViewport: true,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const finePointerMq = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    );
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapabilities = () => {
      setTier({
        isDesktopFinePointer: finePointerMq.matches,
        isMobileViewport: mobileMq.matches,
        prefersReducedMotion: reducedMq.matches,
      });
    };

    syncCapabilities();
    finePointerMq.addEventListener("change", syncCapabilities);
    mobileMq.addEventListener("change", syncCapabilities);
    reducedMq.addEventListener("change", syncCapabilities);

    return () => {
      finePointerMq.removeEventListener("change", syncCapabilities);
      mobileMq.removeEventListener("change", syncCapabilities);
      reducedMq.removeEventListener("change", syncCapabilities);
    };
  }, []);

  const allowRichMotion =
    tier.isDesktopFinePointer &&
    !tier.isMobileViewport &&
    !tier.prefersReducedMotion;

  useEffect(() => {
    if (!allowRichMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [allowRichMotion]);

  const scrollTo = useCallback((target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "auto" });
      return;
    }

    const id = target.startsWith("#") ? target.slice(1) : target;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const value = useMemo<PerformanceTierState>(
    () => ({
      ...tier,
      allowRichMotion,
      scrollTo,
    }),
    [tier, allowRichMotion, scrollTo]
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}
