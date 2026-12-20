"use client";

import { useEffect, useRef, useState } from "react";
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
  baseTiltDeg: number;
}

const CHILDHOOD_PHOTOS: readonly ChildhoodPhoto[] = [
  {
    id: "polaroid-1",
    src: "/mobile/photo-childhood-1.webp",
    alt: "María José en su infancia con traje tradicional, trenzas y rebozo",
    hangOffsetPx: 19,
    baseTiltDeg: 3.2,
  },
  {
    id: "polaroid-2",
    src: "/mobile/photo-childhood-2.webp",
    alt: "Retrato de infancia de María José sonriendo con las manos en la barbilla",
    hangOffsetPx: 26,
    baseTiltDeg: 0,
  },
  {
    id: "polaroid-3",
    src: "/mobile/photo-childhood-3.webp",
    alt: "María José en su infancia con vestido de bailarina y moños",
    hangOffsetPx: 19,
    baseTiltDeg: -3.2,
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
  const scrollerRef = useRef<HTMLDivElement>(null);
  const polaroidRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastScrollLeftRef = useRef<number>(0);
  const swayResetTimerRef = useRef<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }

    const centeredOffset = Math.max(
      0,
      Math.round((scroller.scrollWidth - scroller.clientWidth) / 2),
    );
    scroller.scrollLeft = centeredOffset;
    lastScrollLeftRef.current = centeredOffset;
  }, []);

  useEffect(() => {
    return () => {
      if (swayResetTimerRef.current !== null) {
        window.clearTimeout(swayResetTimerRef.current);
      }
    };
  }, []);

  useGSAP(
    () => {
      if (tier === "fallback" || !sectionRef.current) {
        return;
      }

      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1 },
          {
            scale: tier === "high" ? 1.06 : 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      if (trackMotionRef.current) {
        const shiftPx = tier === "high" ? 18 : 10;
        gsap.fromTo(
          trackMotionRef.current,
          { x: shiftPx },
          {
            x: -shiftPx,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              onUpdate: (self) => {
                const rawDelta = self.getVelocity() / 420;
                const clampedDelta = gsap.utils.clamp(-4, 4, rawDelta);

                polaroidRefs.current.forEach((node, index) => {
                  if (!node) {
                    return;
                  }
                  const photo = CHILDHOOD_PHOTOS[index];
                  if (!photo) {
                    return;
                  }
                  const targetAngle = gsap.utils.clamp(
                    -4,
                    4,
                    photo.baseTiltDeg + clampedDelta * (tier === "high" ? 1 : 0.55),
                  );
                  gsap.to(node, {
                    rotation: targetAngle,
                    duration: 0.45,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                });

                if (swayResetTimerRef.current !== null) {
                  window.clearTimeout(swayResetTimerRef.current);
                }
                swayResetTimerRef.current = window.setTimeout(() => {
                  polaroidRefs.current.forEach((node, index) => {
                    if (!node) {
                      return;
                    }
                    const photo = CHILDHOOD_PHOTOS[index];
                    if (!photo) {
                      return;
                    }
                    gsap.to(node, {
                      rotation: photo.baseTiltDeg,
                      duration: 0.7,
                      ease: "sine.out",
                      overwrite: "auto",
                    });
                  });
                }, 140);
              },
            },
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [tier] },
  );

  const handleHorizontalScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller || tier === "fallback") {
      return;
    }

    const deltaX = scroller.scrollLeft - lastScrollLeftRef.current;
    lastScrollLeftRef.current = scroller.scrollLeft;

    const swing = gsap.utils.clamp(-4, 4, -deltaX * 0.24);

    polaroidRefs.current.forEach((node, index) => {
      if (!node) {
        return;
      }
      const photo = CHILDHOOD_PHOTOS[index];
      if (!photo) {
        return;
      }
      const angle = gsap.utils.clamp(-4, 4, photo.baseTiltDeg + swing);
      gsap.to(node, {
        rotation: angle,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto",
      });
    });

    if (swayResetTimerRef.current !== null) {
      window.clearTimeout(swayResetTimerRef.current);
    }
    swayResetTimerRef.current = window.setTimeout(() => {
      polaroidRefs.current.forEach((node, index) => {
        if (!node) {
          return;
        }
        const photo = CHILDHOOD_PHOTOS[index];
        if (!photo) {
          return;
        }
        gsap.to(node, {
          rotation: photo.baseTiltDeg,
          duration: 0.65,
          ease: "sine.out",
          overwrite: "auto",
        });
      });
    }, 120);
  };

  const handleSelectPhoto = (index: number) => {
    setFocusedIndex((prev) => (prev === index ? null : index));
    const node = polaroidRefs.current[index];
    if (node) {
      node.scrollIntoView({
        behavior: tier === "fallback" ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section
      id="escena-recuerdos"
      ref={sectionRef}
      aria-label="A través de los años"
      className="relative h-dvh w-full overflow-hidden bg-champagne"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <Image
          src="/mobile/bg-scene2-colonnade.webp"
          alt="Corredor de columnas de piedra, hojas de olivo y cortina traslúcida"
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center select-none"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-ivory/48 via-ivory/22 to-transparent"
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-[12.5dvh] pb-[15.5dvh]">
        <header className="flex flex-col items-center px-6 text-center">
          <h2 className="font-display text-[clamp(2.55rem,11.2vw,3.15rem)] font-normal leading-[1.03] tracking-[-0.01em] text-ebony">
            A través
            <br />
            de los años
          </h2>
          <GoldDivider className="mt-4" lineWidthClass="w-[62px]" />
        </header>

        <div className="relative flex w-full flex-col items-center">
          <div
            ref={scrollerRef}
            data-lenis-prevent-horizontal
            onScroll={handleHorizontalScroll}
            className="no-scrollbar w-full overflow-x-auto overflow-y-visible snap-x snap-mandatory py-4"
          >
            <div
              ref={trackMotionRef}
              className="relative mx-auto w-[412px] will-change-transform"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 412 58"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-0 left-0 z-10 h-[58px] w-[412px] overflow-visible"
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
                  d="M -24 6 Q 206 44 436 6"
                  fill="none"
                  stroke="#5C4115"
                  strokeOpacity="0.3"
                  strokeWidth="3"
                  transform="translate(0, 1.5)"
                />
                <path
                  d="M -24 6 Q 206 44 436 6"
                  fill="none"
                  stroke="url(#goldenCordGradient)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative flex items-start justify-center gap-[10px] px-[25px]">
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
                        transform: `rotate(${photo.baseTiltDeg}deg)`,
                        transformOrigin: "50% 0%",
                      }}
                      className={`group relative flex w-[114px] shrink-0 snap-center cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-antique ${
                        isFocused ? "z-30" : "z-10"
                      }`}
                    >
                      <BrassClip />

                      <div
                        className={`w-full drop-shadow-[0_10px_18px_rgba(35,29,24,0.28)] transition-transform duration-300 ${
                          isFocused ? "scale-[1.1]" : "group-hover:scale-[1.03]"
                        }`}
                      >
                        <div className="polaroid-deckled w-full bg-[#F2E9D8] p-[6px] pb-[19px]">
                          <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold-champagne/35 bg-[#E6DAC5]">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="130px"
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
    </section>
  );
}
