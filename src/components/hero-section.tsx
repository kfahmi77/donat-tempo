"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100dvh-72px)] items-end overflow-hidden bg-plum md:items-center">
      {/* Full-bleed background photograph */}
      <Image
        src="/images/hero-donuts.jpg"
        alt="Koleksi donat brioche Donat Tempo di atas piring keramik"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center brightness-[0.88] contrast-[1.06] saturate-[1.12]"
      />

      {/* Rich Deep Plum editorial scrim for crisp cream typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#24131F]/92 via-[#331B2B]/65 to-[#24131F]/35 md:bg-gradient-to-r md:from-[#261420]/94 md:via-[#3A2031]/74 md:to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <motion.div
          className="max-w-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Authentic brand wordmark with smiling tempo arc */}
          <div className="mb-6 inline-flex flex-col items-start">
            <span className="text-xs font-medium tracking-[0.28em] text-[#E6CFA9] lowercase">
              dapur brioche cipete
            </span>
            <h1 className="mt-2 font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#F7F1E7] sm:text-6xl lg:text-[4.25rem]">
              donat temp
              <span
                aria-label="o"
                className="relative inline-block size-[0.66em] translate-y-[0.02em] rounded-full border-[0.21em] border-[#F7F1E7] align-baseline"
              />
            </h1>
            <svg
              width="148"
              height="24"
              viewBox="0 0 148 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mt-2.5 text-[#D8BE95]"
            >
              <path
                d="M4 3C28 21 120 21 144 3"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="74" cy="16.5" r="4" fill="#F7F1E7" />
            </svg>
          </div>

          <p className="max-w-[42ch] text-base leading-relaxed text-[#F2E9DD]/92 sm:text-lg">
            Digoreng hangat setiap tiga jam dari adonan kentang fermentasi 18
            jam. Tersedia satuan atau kotak bingkisan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#box-builder"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-[#F7F1E7] text-[#2A1724] hover:bg-[#EFE4D4]"
              )}
            >
              <span>Susun Box</span>
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </a>
            <a
              href="#menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-[#F7F1E7]/45 bg-[#2A1724]/35 text-[#F7F1E7] hover:border-[#F7F1E7] hover:bg-[#F7F1E7]/15"
              )}
            >
              Lihat Menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
