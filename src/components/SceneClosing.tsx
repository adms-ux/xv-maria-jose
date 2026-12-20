"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  EditorialMonogram,
  GoldDivider,
} from "@/components/EditorialPrimitives";
import { useQualityTier } from "@/hooks/useQualityTier";
import { downloadInvitationCalendar } from "@/lib/calendar";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const PARTY_MAP_URL = "https://maps.app.goo.gl/fThsBJgKQu7u1ArG7?g_st=aw";

const COLOPHON_WHATSAPP_URL =
  "https://wa.me/522481610225?text=Hola%2C%20vi%20la%20invitaci%C3%B3n%20de%20XV%20a%C3%B1os%20de%20Mar%C3%ADa%20Jos%C3%A9%20y%20me%20gustar%C3%ADa%20cotizar%20una%20invitaci%C3%B3n%20digital.";

export function SceneClosing() {
  const tier = useQualityTier();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lightVeilRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const isScrollDriven = tier !== "fallback";

  useEffect(() => {
    if (!isScrollDriven || !videoRef.current) {
      return;
    }

    const playPromise = videoRef.current.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Keep closing-poster.webp visible if autoplay is restricted by OS battery saver.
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
          start: "top bottom",
          end: "top top",
          scrub: 0.8,
        },
      });

      if (stageRef.current) {
        tl.fromTo(
          stageRef.current,
          { "--top-feather": "16%" },
          { "--top-feather": "0%", ease: "none" },
          0,
        );
      }

      if (mediaRef.current) {
        tl.fromTo(
          mediaRef.current,
          { scale: 1.1 },
          { scale: 1, ease: "none" },
          0,
        );
      }

      if (lightVeilRef.current) {
        tl.fromTo(
          lightVeilRef.current,
          { opacity: 0 },
          { opacity: 1, ease: "none" },
          0.1,
        );
      }

      if (monogramRef.current) {
        tl.fromTo(
          monogramRef.current,
          { y: 34, scale: 0.88, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: "none" },
          0.18,
        );
      }

      if (detailsRef.current) {
        tl.fromTo(
          detailsRef.current,
          { y: 42, opacity: 0 },
          { y: 0, opacity: 1, ease: "none" },
          0.26,
        );
      }
    },
    { scope: sectionRef, dependencies: [isScrollDriven] },
  );

  return (
    <section
      id="escena-fiesta"
      ref={sectionRef}
      aria-label="Fiesta y cierre"
      className={`relative z-40 h-dvh w-full touch-pan-y ${
        isScrollDriven ? "-mt-[100dvh]" : ""
      }`}
    >
      <div
        ref={stageRef}
        className="scene-feather-top relative h-dvh w-full overflow-hidden bg-champagne"
      >
        <div
          ref={mediaRef}
          className="absolute inset-0 h-full w-full origin-center will-change-transform"
        >
          <Image
            src="/mobile/closing-poster.webp"
            alt="Patio al atardecer con mesa festiva y faroles con velas encendidas"
            fill
            loading="eager"
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-center select-none"
          />

          {isScrollDriven ? (
            <video
              ref={videoRef}
              src="/mobile/closing-loop.mp4"
              poster="/mobile/closing-poster.webp"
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
          ref={lightVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[58%] bg-gradient-to-b from-[#F5E7D2]/42 via-[#F5E7D2]/20 to-transparent will-change-opacity"
        />

        <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-[6.2dvh] text-center">
          <div className="flex w-full max-w-[330px] flex-col items-center px-6">
            <div ref={monogramRef} className="will-change-transform">
              <EditorialMonogram size="closing" />
            </div>

            <div
              ref={detailsRef}
              className="flex w-full flex-col items-center will-change-transform"
            >
              <h2 className="mt-1.5 font-display text-[clamp(2.85rem,12.2vw,3.5rem)] font-normal leading-none tracking-[-0.01em] text-ebony">
                Fiesta
              </h2>

              <GoldDivider className="mt-3.5" lineWidthClass="w-[62px]" />

              <p className="mt-4 max-w-[280px] font-sans text-[14px] font-normal leading-[1.52] text-ebony">
                Calle Domingo Arenas esq. Calle Hidalgo, San Mateo Ayecac, Tlax.
              </p>

              <a
                id="cta-mapa-fiesta"
                href={PARTY_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-w-[232px] items-center justify-center rounded-full border border-[#E5CE9F]/75 bg-gold-antique px-8 py-2.5 font-display text-[19px] font-medium tracking-[0.02em] text-ivory shadow-[0_10px_26px_rgba(35,29,24,0.28)] transition-colors duration-300 hover:bg-[#6B4E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
              >
                Abrir mapa de la fiesta
              </a>

              <button
                id="cta-agregar-calendario"
                type="button"
                onClick={downloadInvitationCalendar}
                className="mt-3.5 cursor-pointer font-sans text-[13.5px] font-medium tracking-[0.02em] text-ebony underline decoration-ebony/65 underline-offset-4 transition-colors duration-200 hover:text-gold-antique hover:decoration-gold-antique focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-antique"
              >
                Agregar al calendario
              </button>
            </div>
          </div>

          <footer className="flex w-full justify-center bg-gradient-to-t from-[#231D18]/82 via-[#231D18]/44 to-transparent px-4 pt-9 pb-3.5">
            <a
              id="colofon-credito"
              href={COLOPHON_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap font-sans text-[11px] font-normal tracking-[0.08em] text-ivory/65 transition-colors duration-300 hover:text-ivory/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
            >
              Invitación diseñada a la medida · Crear la tuya
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
}
