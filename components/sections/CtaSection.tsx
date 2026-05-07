"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "../ui/Button";
import { MotionFadeUp } from "../ui/MotionFadeUp";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    // 백엔드 미연결 — placeholder
    console.log("[ponten] newsletter submit:", email);
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-warm-gradient py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-coral/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <MotionFadeUp>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-[12.5px] text-coral-dark backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            지금 상담 신청 시 1주 내 매칭 보장
          </div>

          <h2 className="serif mt-6 text-[32px] sm:text-[42px] leading-[1.3] text-ink">
            지금, 우리 가족만의
            <br /> 여행 이야기를 시작해보세요
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-[1.8] text-muted">
            무료 상담은 부담 없이. 폰텐의 큐레이터가 30분 안에 우리 가족의
            ‘첫 줄’을 함께 그려드립니다.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href="#" size="lg">
              무료 상담 신청 <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#experts" variant="ghost" size="lg">
              전문가 다시 보기
            </Button>
          </div>

          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-line bg-white/70 p-6 backdrop-blur">
            <div className="flex items-center justify-center gap-2 text-[13.5px] text-ink/70">
              <Mail className="h-4 w-4 text-coral" />
              여행 영감 뉴스레터 받기
            </div>
            {submitted ? (
              <p className="mt-4 text-[14px] text-sage-dark">
                고맙습니다. 곧 첫 영감 메일을 보내드릴게요.
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                className="mt-4 flex items-center gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일 주소"
                  className="flex-1 rounded-full border border-line bg-cream px-4 py-2.5 text-[14px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-coral"
                />
                <button
                  type="submit"
                  className="rounded-full bg-ink px-5 py-2.5 text-[14px] text-cream transition-colors hover:bg-ink/85"
                >
                  구독
                </button>
              </form>
            )}
          </div>
        </MotionFadeUp>
      </div>
    </section>
  );
}
