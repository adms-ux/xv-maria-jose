"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GoldDivider } from "@/components/EditorialPrimitives";
import { useQualityTier } from "@/hooks/useQualityTier";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ChildhoodPhoto {
  id: string;
  src: string;
  alt: string;
  hangOffsetPx: number;
  fallbackHangOffsetPx: number;
  baseTiltDeg: number;
  swayKeyframes: readonly [number, number, number, number];
}

const CHILDHOOD_PHOTOS: readonly ChildhoodPhoto[] = [
  {
    id: "polaroid-1",
    src: "/mobile/photo-childhood-1.webp",
    alt: "María José en su infancia con traje tradicional, trenzas y rebozo",
    hangOffsetPx: 29,
    fallbackHangOffsetPx: 19,
    baseTiltDeg: 3,
    swayKeyframes: [5.2, -4.4, 3.8, 2.4],
  },
  {
    id: "polaroid-2",
    src: "/mobile/photo-childhood-2.webp",
    alt: "Retrato de infancia de María José sonriendo con las manos en la barbilla",
    hangOffsetPx: 33,
    fallbackHangOffsetPx: 26,
    baseTiltDeg: 0,
    swayKeyframes: [-4.6, 5.1, -3.9, 0],
  },
  {
    id: "polaroid-3",
    src: "/mobile/photo-childhood-3.webp",
    alt: "María José en su infancia con vestido de bailarina y moños",
    hangOffsetPx: 29,
    fallbackHangOffsetPx: 19,
    baseTiltDeg: -3,
    swayKeyframes: [4.2, -5.2, 4.4, -2.4],
  },
];

function BrassClip() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 44"
      className="pointer-events-none relative z-20 -mb-[14px] h-[34px] w-[18px] drop-shadow-[0_3px_4px_rgba(35,29,24,0.34)]"
    >
      <defs>
        <linearGradient id="brassClipMetal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6D4F1D" />
          <stop offset="32%" stopColor="#C8A562" />
          <stop offset="68%" stopColor="#9A7535" />
          <stop offset="100%" stopColor="#5C4115" />
        </linearGradient>
      </defs>
      <rect
        x="7"
        y="1"
        width="10"
        height="40"
        rx="2.5"
        fill="url(#brassClipMetal)"
        stroke="#4A3310"
        strokeWidth="0.9"
      />
      <rect
        x="4.5"
        y="15"
        width="15"
        height="5"
        rx="1.5"
        fill="#E0C489"
        stroke="#5C4115"
        strokeWidth="0.9"
      />
      <line
        x1="12"
        y1="4"
        x2="12"
        y2="37"
        stroke="#4A3310"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
    </svg>
  );
}

export function SceneMemories() {
  const tier = useQualityTier();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackMotionRef = useRef<HTMLDivElement>(null);
  const exitScrimRef = useRef<HTMLDivElement>(null);
  const polaroidRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const isScrollDriven = tier !== "fallback";

  useGSAP(
    () => {
      if (!isScrollDriven || !sectionRef.current) {
        return;
      }

      // Phase 1: Soft feathered rise over Scene 1 (scrollY: 0 -> 100dvh)
      const entryTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 0.8,
        },
      });

      if (stageRef.current) {
        entryTl.fromTo(
          stageRef.current,
          { "--top-feather": "16%" },
          { "--top-feather": "0%", ease: "none" },
          0,
        );
      }

      if (headerRef.current) {
        entryTl.fromTo(
          headerRef.current,
          { y: 32, opacity: 0.25 },
          { y: 0, opacity: 1, ease: "none" },
          0,
        );
      }

      // Phase 2: Pinned 120% scroll height runway for Polaroids right-to-left glide + pendulum sway
      const pinnedTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 1.2)}`,
          scrub: 0.8,
        },
      });

      if (bgRef.current) {
        pinnedTl.fromTo(
          bgRef.current,
          { scale: 1 },
          { scale: 1.08, ease: "none" },
          0,
        );
      }

      if (trackMotionRef.current) {
        pinnedTl.fromTo(
          trackMotionRef.current,
          { x: 194 },
          { x: -194, ease: "none" },
          0,
        );
      }

      polaroidRefs.current.forEach((node, index) => {
        const photo = CHILDHOOD_PHOTOS[index];
        if (!node || !photo) {
          return;
        }
        const [r0, r1, r2, r3] = photo.swayKeyframes;
        pinnedTl.fromTo(
          node,
          { rotation: r0 },
          {
            keyframes: [
              { rotation: r1, duration: 0.34, ease: "sine.inOut" },
              { rotation: r2, duration: 0.34, ease: "sine.inOut" },
              { rotation: r3, duration: 0.32, ease: "sine.out" },
            ],
          },
          0,
        );
      });

      // Phase 3: Subtle recede, header fade & dim while Scene 3 reveals progressively over Scene 2
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: () => `top+=${Math.round(window.innerHeight * 1.2)} top`,
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      if (innerRef.current) {
        exitTl.fromTo(
          innerRef.current,
          { scale: 1 },
          { scale: 0.95, ease: "none" },
          0,
        );
      }

      if (headerRef.current) {
        exitTl.to(
          headerRef.current,
          { opacity: 0, y: -24, ease: "none" },
          0,
        );
      }

      if (exitScrimRef.current) {
        exitTl.fromTo(
          exitScrimRef.current,
          { opacity: 0 },
          { opacity: 0.42, ease: "none" },
          0,
        );
      }
    },
    { scope: sectionRef, dependencies: [isScrollDriven] },
  );

  const handleSelectPhoto = (index: number) => {
    setFocusedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="escena-recuerdos"
      ref={sectionRef}
      aria-label="A través de los años"
      className={`relative z-20 w-full touch-pan-y ${
        isScrollDriven ? "-mt-[100dvh] h-[320dvh]" : "h-dvh"
      }`}
    >
      <div
        ref={stageRef}
        className={`scene-feather-top ${
          isScrollDriven ? "sticky top-0" : "relative"
        } h-dvh w-full overflow-hidden bg-champagne touch-pan-y`}
      >
        <div
          ref={innerRef}
          className="relative h-full w-full origin-center will-change-transform"
        >
          <div
            ref={bgRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          >
            <Image
              src="/mobile/bg-scene2-colonnade.webp"
              alt="Corredor de columnas de piedra, hojas de olivo y cortina traslúcida"
              fill
              loading="eager"
              sizes="(max-width: 430px) 100vw, 430px"
              className="object-cover object-center select-none"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[48%] bg-gradient-to-b from-ivory/52 via-ivory/22 to-transparent"
          />

          <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-[12dvh] pb-[14dvh] touch-pan-y">
            <header
              ref={headerRef}
              className="flex flex-col items-center px-6 text-center will-change-transform"
            >
              <h2 className="font-display text-[clamp(2.55rem,11.2vw,3.15rem)] font-normal leading-[1.03] tracking-[-0.01em] text-ebony">
                A través
                <br />
                de los años
              </h2>
              <GoldDivider className="mt-4" lineWidthClass="w-[62px]" />
            </header>

            <div className="relative flex w-full flex-col items-center overflow-hidden py-4 touch-pan-y">
              {isScrollDriven ? (
                <div className="relative h-[304px] w-full touch-pan-y">
                  <div
                    ref={trackMotionRef}
                    className="absolute top-0 left-1/2 -ml-[305px] w-[610px] will-change-transform touch-pan-y"
                  >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 610 64"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute top-0 left-0 z-10 h-[64px] w-[610px] overflow-visible"
                  >
                    <defs>
                      <linearGradient
                        id="goldenCordGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#9B7734" />
                        <stop offset="28%" stopColor="#D7B97B" />
                        <stop offset="50%" stopColor="#C6A464" />
                        <stop offset="72%" stopColor="#D7B97B" />
                        <stop offset="100%" stopColor="#9B7734" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M -260 2 Q 305 64 870 2"
                      fill="none"
                      stroke="#5C4115"
                      strokeOpacity="0.32"
                      strokeWidth="3.2"
                      transform="translate(0, 1.5)"
                    />
                    <path
                      d="M -260 2 Q 305 64 870 2"
                      fill="none"
                      stroke="url(#goldenCordGradient)"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="relative flex items-start justify-center gap-[26px] px-[26px] touch-pan-y">
                    {CHILDHOOD_PHOTOS.map((photo, index) => {
                      const isFocused = focusedIndex === index;

                      return (
                        <button
                          key={photo.id}
                          id={photo.id}
                          type="button"
                          ref={(el) => {
                            polaroidRefs.current[index] = el;
                          }}
                          onClick={() => handleSelectPhoto(index)}
                          aria-pressed={isFocused}
                          style={{
                            marginTop: `${photo.hangOffsetPx}px`,
                            transformOrigin: "50% 0%",
                          }}
                          className={`group relative flex w-[168px] shrink-0 cursor-pointer flex-col items-center will-change-transform touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-antique ${
                            isFocused ? "z-30" : "z-10"
                          }`}
                        >
                          <BrassClip />

                          <div
                            className={`w-full drop-shadow-[0_14px_22px_rgba(35,29,24,0.3)] transition-transform duration-300 ${
                              isFocused
                                ? "scale-[1.07]"
                                : "group-hover:scale-[1.02]"
                            }`}
                          >
                            <div className="polaroid-deckled w-full bg-[#F2E9D8] p-[8px] pb-[24px]">
                              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold-champagne/35 bg-[#E6DAC5]">
                                <Image
                                  src={photo.src}
                                  alt={photo.alt}
                                  fill
                                  loading="eager"
                                  sizes="180px"
                                  className="object-cover object-center select-none"
                                />
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  </div>
                </div>
              ) : (
                <div className="relative mx-auto w-full max-w-[384px] px-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 384 54"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute top-0 left-0 z-10 h-[54px] w-full overflow-visible"
                  >
                    <path
                      d="M -16 8 Q 192 42 400 8"
                      fill="none"
                      stroke="#C6A464"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="relative flex items-start justify-center gap-[10px]">
                    {CHILDHOOD_PHOTOS.map((photo, index) => {
                      const isFocused = focusedIndex === index;

                      return (
                        <button
                          key={photo.id}
                          id={photo.id}
                          type="button"
                          onClick={() => handleSelectPhoto(index)}
                          aria-pressed={isFocused}
                          style={{
                            marginTop: `${photo.fallbackHangOffsetPx}px`,
                            transform: `rotate(${photo.baseTiltDeg}deg)`,
                            transformOrigin: "50% 0%",
                          }}
                          className={`relative flex w-[110px] shrink-0 cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-antique ${
                            isFocused ? "z-30" : "z-10"
                          }`}
                        >
                          <BrassClip />
                          <div className="w-full drop-shadow-[0_10px_16px_rgba(35,29,24,0.26)]">
                            <div className="polaroid-deckled w-full bg-[#F2E9D8] p-[6px] pb-[18px]">
                              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold-champagne/35 bg-[#E6DAC5]">
                                <Image
                                  src={photo.src}
                                  alt={photo.alt}
                                  fill
                                  loading="eager"
                                  sizes="120px"
                                  className="object-cover object-center select-none"
                                />
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <p
                aria-live="polite"
                className={`mt-3 min-h-[20px] px-6 text-center font-display text-[15px] italic tracking-[0.01em] text-ebony transition-opacity duration-300 ${
                  focusedIndex !== null ? "opacity-100" : "opacity-0"
                }`}
              >
                Recuerdos de una historia que hoy florece
              </p>
            </div>
          </div>

          <div
            ref={exitScrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-[#1F1812] opacity-0 will-change-opacity"
          />
        </div>
      </div>
    </section>
  );
}
