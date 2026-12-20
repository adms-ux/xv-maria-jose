"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EditorialMonogram } from "@/components/EditorialPrimitives";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useQualityTier } from "@/hooks/useQualityTier";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function SceneHero() {
  const tier = useQualityTier();
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const isScrollDriven = tier !== "fallback";

  useEffect(() => {
    if (!isScrollDriven || !videoRef.current) {
      return;
    }

    const playPromise = videoRef.current.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Keep hero-poster.webp visible if autoplay is restricted by OS battery saver.
      });
    }
  }, [isScrollDriven]);

  useGSAP(
    () => {
      if (!isScrollDriven || !sectionRef.current) {
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      if (mediaRef.current) {
        tl.fromTo(
          mediaRef.current,
          { scale: 1 },
          { scale: 1.12, ease: "none" },
          0,
        );
      }

      if (scrimRef.current) {
        tl.fromTo(
          scrimRef.current,
          { opacity: 0 },
          { opacity: 0.46, ease: "none" },
          0,
        );
      }

      if (headerRef.current) {
        tl.fromTo(
          headerRef.current,
          { yPercent: 0, opacity: 1 },
          { yPercent: -14, opacity: 0.12, ease: "none" },
          0,
        );
      }

      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { y: 0, opacity: 1 },
          { y: 18, opacity: 0, ease: "none" },
          0,
        );
      }
    },
    { scope: sectionRef, dependencies: [isScrollDriven] },
  );

  return (
    <section
      id="escena-hero"
      ref={sectionRef}
      aria-label="Portada de invitación XV Años de María José"
      className={`relative z-10 w-full touch-pan-y ${
        isScrollDriven ? "h-[200dvh]" : "h-dvh"
      }`}
    >
      <div
        className={`${
          isScrollDriven ? "sticky top-0" : "relative"
        } h-dvh w-full overflow-hidden bg-ivory`}
      >
        <div
          ref={mediaRef}
          className="absolute inset-0 h-full w-full origin-center will-change-transform"
        >
          <Image
            src="/mobile/hero-poster.webp"
            alt="Arco de piedra caliza con tiara sobre seda champán y pedestal"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-center select-none"
          />

          {isScrollDriven ? (
            <video
              ref={videoRef}
              src="/mobile/hero-loop.mp4"
              poster="/mobile/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              onLoadedData={() => setVideoReady(true)}
              onPlaying={() => setVideoReady(true)}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : null}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[44%] bg-gradient-to-b from-ivory/30 via-ivory/10 to-transparent"
        />

        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[8] bg-[#1F1812] opacity-0 will-change-opacity"
        />

        <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-5 pt-[3dvh] pb-[4.2dvh] text-center">
          <header
            ref={headerRef}
            className="flex w-full max-w-[360px] flex-col items-center will-change-transform"
          >
            <EditorialMonogram size="hero" priority />

            <h1 className="mt-1 font-display text-[clamp(3.4rem,14.8vw,4.15rem)] font-normal leading-[0.94] tracking-[-0.015em] text-ebony">
              María José
            </h1>

            <div className="mt-1.5 flex w-full max-w-[324px] items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gold-champagne"
              />
              <p className="font-display text-[clamp(1.68rem,7.2vw,2.08rem)] italic leading-none text-ebony">
                Mis XV Años
              </p>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gold-champagne"
              />
            </div>

            <p className="mt-2 font-sans text-[12.5px] font-normal tracking-[0.015em] text-ebony/95">
              16 de Enero, 2027 · San Mateo Ayecac, Tlaxcala
            </p>
          </header>

          <div
            ref={ctaRef}
            className="flex w-full justify-center will-change-transform"
          >
            <button
              id="cta-ver-ubicaciones"
              type="button"
              onClick={() => scrollTo("#escena-ceremonia")}
              className="inline-flex min-w-[216px] cursor-pointer items-center justify-center rounded-full border border-[#E5CE9F]/80 bg-gold-antique px-9 py-2.5 font-display text-[19px] font-medium tracking-[0.02em] text-ivory shadow-[0_10px_28px_rgba(35,29,24,0.3)] transition-colors duration-300 hover:bg-[#6B4E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
            >
              Ver ubicaciones
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
