"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { MotionFadeUp } from "../ui/MotionFadeUp";
import { faqs } from "@/lib/data/faqs";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="자주 묻는 질문"
          title={
            <>
              떠나기 전, 마음에
              <br /> 남는 질문들
            </>
          }
        />

        <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-cream/60">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <MotionFadeUp key={f.q} delay={i * 0.04}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="serif text-[17px] leading-[1.5] text-ink">
                    {f.q}
                  </span>
                  <span
                    className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line transition-transform ${
                      isOpen ? "rotate-45 bg-coral text-white border-coral" : "text-ink/60"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[14.5px] leading-[1.85] text-muted">
                      {f.a}
                    </p>
                  </div>
                </div>
              </MotionFadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
