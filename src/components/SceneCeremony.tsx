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
}

const CHURCH_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=C.+Buenos+Aires+16,+San+Mateo+Ayecac,+Tepetitla+de+Lardizabal,+Tlaxcala";

export function SceneCeremony() {
  const tier = useQualityTier();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const exitScrimRef = useRef<HTMLDivElement>(null);

  const isScrollDriven = tier !== "fallback";

  useGSAP(
    () => {
      if (!isScrollDriven || !sectionRef.current) {
        return;
      }

      // Progressive arch-curtain clip-path reveal over Scene 2
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          {
            clipPath: "inset(14% 5% 0% 5% round 140px 140px 0px 0px)",
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top 12%",
              scrub: 0.8,
            },
          },
        );
      }

      // Dramatic 3-plane 2.5D Parallax across Scene 3 full scroll runway
      const parallaxTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      // Plane 1 (Far background cloister): rises slowly
      if (bgLayerRef.current) {
        parallaxTl.fromTo(
          bgLayerRef.current,
          { yPercent: 10, scale: 1.09 },
          { yPercent: -8, scale: 1, ease: "none" },
          0,
        );
      }

      // Plane 3 (Foreground flowers & silk): travels significantly faster with subtle scale
      if (fgLayerRef.current) {
        parallaxTl.fromTo(
          fgLayerRef.current,
          { yPercent: 20, scale: 0.98 },
          { yPercent: -10, scale: 1.1, ease: "none" },
          0,
        );
      }

      // Plane 2 (Midground Family & Ceremony card): scales & fades in cleanly with scrub
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0.12, scale: 0.9, y: 42 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 86%",
              end: "top 10%",
              scrub: 0.8,
            },
          },
        );
      }

      // Subtle atmospheric dim while Scene 4 rises over Scene 3
      if (exitScrimRef.current) {
        gsap.fromTo(
          exitScrimRef.current,
          { opacity: 0 },
          {
            opacity: 0.42,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: () => `top+=${Math.round(window.innerHeight * 0.6)} top`,
              end: "bottom bottom",
              scrub: 0.8,
            },
          },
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
        isScrollDriven ? "-mt-[100dvh] h-[260dvh]" : "h-dvh"
      }`}
    >
      <div
        ref={stageRef}
        className={`${
          isScrollDriven ? "sticky top-0" : "relative"
        } h-dvh w-full overflow-hidden bg-champagne touch-pan-y`}
      >
        <div
          ref={bgLayerRef}
          className="absolute inset-x-0 -top-[16%] h-[132%] w-full will-change-transform"
        >
          <Image
            src="/mobile/bg-scene3-cloister.webp"
            alt="Claustro de piedra soleado con muro luminoso y campanario al fondo"
            fill
            loading="eager"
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

        <div
          ref={contentRef}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pt-[15dvh] pb-[23dvh] text-center will-change-transform"
        >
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
          className="pointer-events-none absolute inset-x-0 -bottom-[14%] z-20 h-[118%] w-full origin-bottom will-change-transform select-none"
        >
          <Image
            src="/mobile/subject-scene3-foreground.webp"
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-bottom drop-shadow-[0_-10px_22px_rgba(35,29,24,0.16)]"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[24%] bg-gradient-to-t from-[#241A12]/74 via-[#3D2B1D]/26 to-transparent"
        />

        <div
          ref={exitScrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#1F1812] opacity-0 will-change-opacity"
        />
      </div>
    </section>
  );
}
