import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ConsultationCTA = () => {
  return (
    <section className="relative overflow-hidden bg-espresso py-24 text-ivory md:py-32">
      {/* 배경 사진 (아주 낮은 불투명도로 무게감만 더함) */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <img
          src="/images/portfolio/projects/dc-222713039856.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/90 to-espresso" />

      <div className="container-custom relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-light">Consultation</p>

          <h2 className="mt-6 font-serif text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.28] tracking-editorial text-ivory">
            당신의 이상적인 공간을
            <br className="hidden sm:block" /> 함께 그려보시겠어요
          </h2>

          <p className="mx-auto mt-6 max-w-lg break-keep text-[14px] leading-[1.95] text-stone-light">
            18년 경력의 나경화 대표가 직접 상담합니다. 같은 평형이라도 사는 사람에 따라 집은
            달라지니까, 지금 집의 조건과 가족의 하루를 들려주세요.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="pill-bronze px-8 py-3.5">
              무료 상담 신청
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/contact"
              className="pill border border-white/25 px-8 py-3.5 text-ivory/85 hover:border-white/60 hover:text-ivory"
            >
              연락처 보기
            </Link>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-2 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.24em] text-stone">
            <span>010-6276-5219</span>
            <span className="normal-case tracking-[0.08em] text-stone/80">laillic@naver.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationCTA;
