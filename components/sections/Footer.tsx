import { Instagram, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="serif text-[22px] tracking-tight text-ink">
                Ponten
              </span>
              <span className="text-[12.5px] tracking-[0.18em] text-coral font-medium">
                폰텐
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.8] text-muted">
              우리 가족의 이야기로 짜는 여행. <br />
              현지 전문가 1:1 매칭, 가족 맞춤 자유여행 서비스.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: MessageCircle, label: "Kakao" },
                { icon: Mail, label: "Email" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/70 hover:text-ink hover:border-ink/40 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="text-[13px] font-medium text-ink/85">서비스</h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-muted">
                <li>
                  <a href="#service" className="hover:text-ink">
                    어떻게 진행되나요
                  </a>
                </li>
                <li>
                  <a href="#experts" className="hover:text-ink">
                    전문가
                  </a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-ink">
                    여행 사례
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-[13px] font-medium text-ink/85">고객</h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-muted">
                <li>
                  <a href="#faq" className="hover:text-ink">
                    자주 묻는 질문
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-ink">
                    상담 신청
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-[13px] font-medium text-ink/85">회사</h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-muted">
                <li>
                  <a href="#" className="hover:text-ink">
                    이용약관
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-ink">
                    개인정보처리방침
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-ink">
                    사업자정보
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[12.5px] text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Ponten. All rights reserved.</span>
          <span>
            폰텐(Ponten)은 가족 단위 여행 큐레이션을 전문으로 합니다.
          </span>
        </div>
      </div>
    </footer>
  );
}
