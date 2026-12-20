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
  ScrollTrigger.config({ ignoreMobileResize: true });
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
    hangOffsetPx: 27,
    fallbackHangOffsetPx: 19,
    baseTiltDeg: 2.8,
    swayKeyframes: [3.8, -3.2, 2.8, 2.0],
  },
  {
    id: "polaroid-2",
    src: "/mobile/photo-childhood-2.webp",
    alt: "Retrato de infancia de María José sonriendo con las manos en la barbilla",
    hangOffsetPx: 31,
    fallbackHangOffsetPx: 26,
    baseTiltDeg: 0,
    swayKeyframes: [-3.4, 3.8, -2.8, 0],
  },
  {
    id: "polaroid-3",
    src: "/mobile/photo-childhood-3.webp",
    alt: "María José en su infancia con vestido de bailarina y moños",
    hangOffsetPx: 27,
    fallbackHangOffsetPx: 19,
    baseTiltDeg: -2.8,
    swayKeyframes: [3.2, -3.8, 3.0, -2.0],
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
  const bgRef = useRef<HTMLDivElement>(null);
  const trackMotionRef = useRef<HTMLDivElement>(null);
  const polaroidRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const isScrollDriven = tier !== "fallback";

  useGSAP(
    () => {
      if (!isScrollDriven || !sectionRef.current) {
        return;
      }

      // Read only the parent h-[175lvh] scroll progress (zero GSAP pin: true)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1 },
          { scale: 1.05, ease: "none" },
          0,
        );
      }

      if (trackMotionRef.current) {
        tl.fromTo(
          trackMotionRef.current,
          { x: 170 },
          { x: -170, ease: "none" },
          0,
        );
      }

      polaroidRefs.current.forEach((node, index) => {
        const photo = CHILDHOOD_PHOTOS[index];
        if (!node || !photo) {
          return;
        }
        const [r0, r1, r2, r3] = photo.swayKeyframes;
        tl.fromTo(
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
        isScrollDriven ? "h-[175lvh]" : "h-[100lvh]"
      }`}
    >
      <div className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-champagne shadow-[0_-18px_48px_rgba(35,29,24,0.22)] touch-pan-y">
        <div ref={bgRef} className="absolute inset-0 h-full w-full">
          <Image
            src="/mobile/bg-scene2-colonnade.webp"
            alt="Corredor de columnas de piedra, hojas de olivo y cortina traslúcida"
            fill
            loading="eager"
            decoding="sync"
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-center select-none"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[46%] bg-gradient-to-b from-ivory/50 via-ivory/22 to-transparent"
        />

        <div className="relative z-10 flex h-[100svh] max-h-[100lvh] w-full flex-col items-center pt-[9svh] pb-[5svh] touch-pan-y">
          <header className="flex shrink-0 flex-col items-center px-6 text-center">
            <h2 className="font-display text-[clamp(2.55rem,11.2vw,3.15rem)] font-normal leading-[1.03] tracking-[-0.01em] text-ebony">
              A través
              <br />
              de los años
            </h2>
            <GoldDivider className="mt-4" lineWidthClass="w-[62px]" />
          </header>

          <div className="relative flex w-full flex-1 flex-col items-center justify-center overflow-hidden touch-pan-y">
            {isScrollDriven ? (
              <div className="relative h-[288px] w-full touch-pan-y">
                <div
                  ref={trackMotionRef}
                  className="absolute top-0 left-1/2 -ml-[285px] w-[570px] touch-pan-y"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 570 60"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute top-0 left-0 z-10 h-[60px] w-[570px] overflow-visible"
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
                      d="M -220 2 Q 285 60 790 2"
                      fill="none"
                      stroke="#5C4115"
                      strokeOpacity="0.32"
                      strokeWidth="3.2"
                      transform="translate(0, 1.5)"
                    />
                    <path
                      d="M -220 2 Q 285 60 790 2"
                      fill="none"
                      stroke="url(#goldenCordGradient)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="relative flex items-start justify-center gap-[24px] px-[27px] touch-pan-y">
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
                          className={`group relative flex w-[156px] shrink-0 cursor-pointer flex-col items-center touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-antique ${
                            isFocused ? "z-30" : "z-10"
                          }`}
                        >
                          <BrassClip />

                          <div
                            className={`w-full drop-shadow-[0_12px_20px_rgba(35,29,24,0.28)] transition-transform duration-300 ${
                              isFocused
                                ? "scale-[1.06]"
                                : "group-hover:scale-[1.02]"
                            }`}
                          >
                            <div className="polaroid-deckled w-full bg-[#F2E9D8] p-[7px] pb-[22px]">
                              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold-champagne/35 bg-[#E6DAC5]">
                                <Image
                                  src={photo.src}
                                  alt={photo.alt}
                                  fill
                                  loading="eager"
                                  decoding="sync"
                                  sizes="170px"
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
                                decoding="sync"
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
              className={`mt-2 min-h-[20px] px-6 text-center font-display text-[15px] italic tracking-[0.01em] text-ebony transition-opacity duration-300 ${
                focusedIndex !== null ? "opacity-100" : "opacity-0"
              }`}
            >
              Recuerdos de una historia que hoy florece
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
