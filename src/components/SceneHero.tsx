"use client";

import { useRef, useState } from "react";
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
  const headerRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const shouldPlayVideo = tier === "high" || tier === "medium";

  useGSAP(
    () => {
      if (tier === "fallback" || !sectionRef.current || !headerRef.current) {
        return;
      }

      gsap.to(headerRef.current, {
        yPercent: tier === "high" ? -14 : -7,
        opacity: tier === "high" ? 0.25 : 0.6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [tier] },
  );

  return (
    <section
      id="escena-hero"
      ref={sectionRef}
      aria-label="Portada de invitación XV Años de María José"
      className="relative h-dvh w-full overflow-hidden bg-ivory"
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

      {shouldPlayVideo ? (
        <video
          src="/mobile/hero-loop.mp4"
          poster="/mobile/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setVideoReady(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-ivory/30 via-ivory/10 to-transparent"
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

        <div className="flex w-full justify-center">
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
    </section>
  );
}
