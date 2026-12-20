"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GoldDiamond } from "@/components/EditorialPrimitives";
import { useQualityTier } from "@/hooks/useQualityTier";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const CHURCH_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=C.+Buenos+Aires+16,+San+Mateo+Ayecac,+Tepetitla+de+Lardizabal,+Tlaxcala";

export function SceneCeremony() {
  const tier = useQualityTier();
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);

  const isScrollDriven = tier !== "fallback";

  useGSAP(
    () => {
      if (!isScrollDriven || !sectionRef.current) {
        return;
      }

      // Subtle y-only parallax (zero clip-path animation, zero GSAP pin: true)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      if (bgLayerRef.current) {
        tl.fromTo(
          bgLayerRef.current,
          { yPercent: -6 },
          { yPercent: 6, ease: "none" },
          0,
        );
      }

      if (fgLayerRef.current) {
        tl.fromTo(
          fgLayerRef.current,
          { yPercent: 10 },
          { yPercent: -6, ease: "none" },
          0,
        );
      }
    },
    { scope: sectionRef, dependencies: [isScrollDriven] },
  );

  return (
    <section
      id="escena-ceremonia"
      ref={sectionRef}
      aria-label="Familia y Ceremonia Religiosa"
      className={`relative z-30 w-full touch-pan-y ${
        isScrollDriven ? "h-[115lvh]" : "h-[100lvh]"
      }`}
    >
      <div className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-champagne shadow-[0_-18px_48px_rgba(35,29,24,0.2)] touch-pan-y">
        <div
          ref={bgLayerRef}
          className="absolute inset-x-0 -top-[10%] h-[120%] w-full"
        >
          <Image
            src="/mobile/bg-scene3-cloister.webp"
            alt="Claustro de piedra soleado con muro luminoso y campanario al fondo"
            fill
            loading="eager"
            decoding="sync"
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-center select-none"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              "radial-gradient(ellipse 92% 62% at 52% 48%, rgba(248, 244, 236, 0.82) 0%, rgba(248, 244, 236, 0.5) 55%, rgba(248, 244, 236, 0) 92%)",
          }}
        />

        <div className="relative z-10 flex h-[100svh] max-h-[100lvh] w-full flex-col items-center justify-center px-6 pt-[14svh] pb-[22svh] text-center">
          <div className="flex flex-col items-center">
            <p className="font-display text-[17px] font-normal tracking-[0.03em] text-stone">
              Mis padres
            </p>
            <span
              aria-hidden="true"
              className="mt-1 mb-2 h-px w-[112px] bg-gold-champagne/80"
            />
            <p className="font-display text-[21.5px] font-medium leading-[1.28] text-ebony">
              Humberto Meza Rodríguez
              <br />y Gabriela Solís Méndez
            </p>
          </div>

          <div className="my-3 flex justify-center">
            <GoldDiamond size="md" />
          </div>

          <div className="flex flex-col items-center">
            <p className="font-display text-[17px] font-normal tracking-[0.03em] text-stone">
              Mi madrina
            </p>
            <p className="mt-0.5 font-display text-[21.5px] font-medium leading-[1.28] text-ebony">
              Nelly Solís Méndez
            </p>
          </div>

          <div className="relative mt-5 w-full max-w-[322px] px-5 py-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 320 210"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_18px_rgba(35,29,24,0.08)]"
            >
              <path
                d="M 14 1 L 306 1 Q 306 14 319 14 L 319 196 Q 306 196 306 209 L 14 209 Q 14 196 1 196 L 1 14 Q 14 14 14 1 Z"
                fill="rgba(248, 244, 236, 0.85)"
                stroke="#C6A464"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center">
              <h2 className="font-display text-[25px] font-normal leading-tight text-ebony">
                Ceremonia Religiosa
              </h2>

              <p className="mt-1.5 font-sans text-[12.5px] font-medium tracking-[0.02em] text-ebony">
                Sábado 16 de Enero, 2027 · 12:00 PM
              </p>

              <p className="mt-1.5 max-w-[260px] font-sans text-[12.5px] font-normal leading-[1.45] text-stone">
                San Mateo Ayecac, C. Buenos Aires 16, San Mateo Ayecac, Tlax.
              </p>

              <a
                id="cta-mapa-iglesia"
                href={CHURCH_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-full border border-[#E5CE9F]/70 bg-gold-antique px-6 py-2 font-sans text-[13px] font-medium tracking-[0.025em] text-ivory shadow-[0_6px_18px_rgba(35,29,24,0.22)] transition-colors duration-300 hover:bg-[#6B4E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-antique"
              >
                Cómo llegar a la iglesia
              </a>
            </div>
          </div>
        </div>

        <div
          ref={fgLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[10%] z-20 h-[112%] w-full select-none"
        >
          <Image
            src="/mobile/subject-scene3-foreground.webp"
            alt=""
            fill
            loading="eager"
            decoding="sync"
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-bottom"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[22%] bg-gradient-to-t from-[#241A12]/68 via-[#3D2B1D]/22 to-transparent"
        />
      </div>
    </section>
  );
}
