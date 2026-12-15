import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { serviceImages } from "@/data/serviceMedia";

const services = [
  {
    id: "01",
    title: "전체 시공",
    english: "Full renovation",
    description:
      "바닥, 벽, 천장, 주방, 욕실까지. 집의 처음과 끝을 한 번에 다시 그립니다.",
    image: serviceImages.full,
    alt: "디자인크림 전체 시공 사례 — 거실과 다이닝",
  },
  {
    id: "02",
    title: "부분 리모델링",
    english: "Partial remodel",
    description:
      "주방, 거실, 욕실처럼 자주 머무는 곳부터. 필요한 곳만 정확하게 손봅니다.",
    image: serviceImages.kitchen,
    alt: "디자인크림 부분 리모델링 사례 — 아일랜드 주방",
  },
  {
    id: "03",
    title: "인테리어 컨설팅",
    english: "Consulting",
    description:
      "지금의 공간을 읽고 방향을 잡아 드립니다. 어디서부터 손대야 할지 막막할 때.",
    image: serviceImages.consulting,
    alt: "디자인크림 인테리어 컨설팅 사례 — 스타일링된 거실",
  },
];

const ServicesHighlight = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-custom">
        <div className="flex flex-col gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze/60" />
              <p className="eyebrow">Services</p>
            </div>
            <h2 className="section-title mt-6 max-w-xl">
              18년 경험의 전문가가
              <br className="hidden sm:block" /> 현장을 직접 관리합니다
            </h2>
          </div>
          <Link to="/services" className="link-line shrink-0 sm:mb-1">
            서비스 자세히 보기
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.id}
              to="/services"
              className="group flex flex-col border-t border-hairline pt-6 transition-colors duration-500 hover:border-bronze/50"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm tracking-[0.2em] text-bronze">
                  {service.id}
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-stone">
                  {service.english}
                </span>
              </div>

              <div className="mt-5 aspect-[4/3] overflow-hidden bg-ivory-deep">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05]"
                />
              </div>

              <h3 className="mt-5 font-serif text-xl text-ink transition-colors duration-300 group-hover:text-bronze-dark">
                {service.title}
              </h3>
              <p className="mt-3 break-keep text-[13px] leading-[1.9] text-stone">
                {service.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-bronze">
                Read more
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesHighlight;
