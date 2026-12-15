import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=80",
    kicker: "18 Years · 97 Projects",
    title: "인테리어를 넘어",
    subtitle: "사람 자체와 맞닿은 공간 디자인",
    description:
      "집을 짓는 일은 사는 사람의 하루를 설계하는 일이라고 믿습니다. 디자인크림은 그 하루를 먼저 듣고 도면을 그립니다.",
    alt: "디자인크림이 시공한 아파트 거실과 주방",
  },
  {
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=80",
    kicker: "Design Practice",
    title: "18년의 노하우로",
    subtitle: "고객의 라이프스타일을 디자인합니다",
    description:
      "색을 고르는 일에서 시작해 가족의 생활 패턴까지. 처음 만난 자리에서 마지막 인사까지 대표가 직접 함께합니다.",
    alt: "따뜻한 우드 톤의 아파트 인테리어",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=80",
    kicker: "Detail Matters",
    title: "완벽한 디테일",
    subtitle: "눈에 보이지 않는 부분까지 꼼꼼하게",
    description:
      "공정마다 충분한 시간을 두고, 보이지 않는 곳까지 마감합니다. 거주자는 그 집에서 10년을 살기 때문입니다.",
    alt: "마감 디테일이 살아 있는 아파트 인테리어",
  },
];

const AUTOPLAY_MS = 7000;

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goTo = useCallback((index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(interval);
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-espresso">
      {/* Slides */}
      {slides.map((item, index) => (
        <div
          key={item.image}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== currentSlide}
        >
          <img
            src={item.image}
            alt={item.alt}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            className={`h-full w-full object-cover transition-transform ease-out ${
              index === currentSlide ? "animate-slow-zoom" : ""
            }`}
          />
        </div>
      ))}

      {/* Cinematic overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/15" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-espresso/70 via-espresso/20 to-transparent" />

      {/* Editorial content */}
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex flex-1 items-end pb-28 pt-32 sm:items-center sm:pb-24">
          <div className="container-custom">
            <div key={currentSlide} className="max-w-2xl text-white [text-shadow:0_1px_28px_rgba(10,9,8,0.45)]">
              <p className="flex animate-fade-in items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-ivory/80 opacity-0 [animation-delay:80ms]">
                <span className="h-px w-8 bg-bronze-light/70" />
                {slide.kicker}
              </p>

              <h1 className="mt-7 animate-fade-in font-serif text-[clamp(2.1rem,5.6vw,4.1rem)] font-light leading-[1.18] tracking-editorial opacity-0 [animation-delay:180ms]">
                {slide.title}
                <br />
                <span className="text-white/90">{slide.subtitle}</span>
              </h1>

              <p className="mt-7 max-w-md animate-fade-in break-keep text-[14px] leading-[1.95] text-white/80 opacity-0 [animation-delay:320ms] sm:text-[15px]">
                {slide.description}
              </p>

              <div className="mt-10 flex animate-fade-in flex-wrap items-center gap-3 opacity-0 [animation-delay:440ms]">
                <Link to="/contact" className="pill-light px-7 py-3.5">
                  무료 상담 신청
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/portfolio" className="pill-ghost-light px-7 py-3.5">
                  시공 사례 보기
                </Link>              </div>
            </div>
          </div>
        </div>

        {/* Bottom control bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-gradient-to-t from-espresso/40 to-transparent">
          <div className="container-custom flex items-center justify-between py-5 sm:py-6">
            <div className="flex items-center gap-5">
              <span className="font-display text-lg tracking-[0.18em] text-white">
                {String(currentSlide + 1).padStart(2, "0")}
                <span className="text-white/40"> / {String(slides.length).padStart(2, "0")}</span>
              </span>
              <div className="flex items-center gap-2">
                {slides.map((item, index) => (
                  <button
                    key={item.image}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`${index + 1}번째 장면 보기`}
                    aria-current={index === currentSlide}
                    className="group py-2"
                  >
                    <span
                      className={`block h-px transition-all duration-700 ${
                        index === currentSlide
                          ? "w-10 bg-bronze-light"
                          : "w-5 bg-white/35 group-hover:bg-white/70"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(currentSlide - 1)}
                aria-label="이전 장면"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-white/70 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(currentSlide + 1)}
                aria-label="다음 장면"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-white/70 hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
