"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "../ui/Button";
import { PolaroidImage } from "../ui/PolaroidImage";

function FamilySilhouette({ tone }: { tone: "child" | "parent" | "elder" }) {
  // 간단한 SVG 실루엣 — placeholder
  if (tone === "child") {
    return (
      <svg viewBox="0 0 100 120" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="38" r="14" fill="#fff" opacity="0.7" />
        <path
          d="M28 96 Q50 74 72 96 L72 120 L28 120 Z"
          fill="#fff"
          opacity="0.6"
        />
      </svg>
    );
  }
  if (tone === "elder") {
    return (
      <svg viewBox="0 0 100 120" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="34" r="13" fill="#fff" opacity="0.7" />
        <path
          d="M22 96 Q50 70 78 96 L78 120 L22 120 Z"
          fill="#fff"
          opacity="0.55"
        />
        <path
          d="M44 50 L44 90"
          stroke="#fff"
          strokeWidth="2"
          opacity="0.6"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 120" className="absolute inset-0 h-full w-full">
      <circle cx="36" cy="36" r="12" fill="#fff" opacity="0.7" />
      <circle cx="66" cy="40" r="11" fill="#fff" opacity="0.6" />
      <path
        d="M14 100 Q50 76 86 100 L86 120 L14 120 Z"
        fill="#fff"
        opacity="0.55"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-warm-gradient pt-10 pb-24 sm:pt-16 sm:pb-32"
    >
      {/* 부드러운 노이즈/오브 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-coral/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-mustard/25 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 md:grid-cols-12 md:gap-8">
        {/* Left — 카피 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-white/60 px-3.5 py-1.5 text-[12.5px] text-coral-dark backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            현지 전문가 1:1 매칭
          </div>

          <h1 className="serif mt-5 text-[34px] leading-[1.28] sm:text-[44px] md:text-[54px] md:leading-[1.22] text-ink">
            우리 가족만의 속도로,
            <br className="hidden sm:block" /> 현지에서{" "}
            <span className="handwrite-underline">살아본 사람</span>과 함께
          </h1>

          <p className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.8] text-muted">
            패키지도 가이드북도 아닌, 우리 가족의 이야기로 짜는 여행. <br />
            폰텐의 현지 전문가가 구성·체력·관심사에 맞춰 일정을 함께
            만들어드려요.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#cta" size="lg">
              무료 상담 신청 <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#experts" variant="ghost" size="lg">
              전문가 둘러보기
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-4 text-[13.5px] text-muted">
            <div className="flex -space-x-2">
              {["#E47A5A", "#9CAE94", "#D9A45B", "#F4B59E"].map((c) => (
                <span
                  key={c}
                  className="h-7 w-7 rounded-full ring-2 ring-cream"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span>
              <strong className="text-ink">3,000+</strong> 가족이 함께한 여행
            </span>
          </div>
        </motion.div>

        {/* Right — 폴라로이드 그룹 */}
        <div className="relative md:col-span-5">
          <div className="relative mx-auto h-[420px] w-full max-w-md sm:h-[460px]">
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -7 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="absolute left-2 top-6 w-[58%]"
            >
              <PolaroidImage tone="warm" rotate={-7} caption="아이의 첫 골목">
                <FamilySilhouette tone="child" />
              </PolaroidImage>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: 5 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="absolute right-0 top-0 w-[60%]"
            >
              <PolaroidImage tone="dawn" rotate={5} caption="할머니와 노을">
                <FamilySilhouette tone="elder" />
              </PolaroidImage>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-0 left-1/2 w-[64%] -translate-x-1/2"
            >
              <PolaroidImage tone="mustard" rotate={-1} caption="우리, 함께">
                <FamilySilhouette tone="parent" />
              </PolaroidImage>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
