import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { serviceImages } from "@/data/serviceMedia";

const servicesList = [
  {
    id: "01",
    title: "전체 시공",
    english: "Full renovation",
    description:
      "바닥, 벽, 천장, 주방, 욕실 등 주거 공간 전체를 새롭게 디자인하고 시공합니다. 고객의 라이프스타일과 취향을 정확히 반영해 모든 공간을 조화롭게 연결합니다.",
    image: serviceImages.full,
    alt: "디자인크림 전체 시공 사례",
    features: [
      "공간 전체의 디자인 컨셉 기획 및 설계",
      "바닥재, 벽지, 조명 등 모든 마감재 시공",
      "주방, 욕실 전체 리모델링",
      "수납공간 맞춤 설계",
      "전기, 설비 시스템 교체 및 개선",
    ],
  },
  {
    id: "02",
    title: "부분 리모델링",
    english: "Partial remodel",
    description:
      "주방, 거실, 욕실 등 특정 공간만을 집중적으로 개선하는 맞춤형 리모델링입니다. 기존 공간의 장점은 살리고, 필요한 부분만 효율적으로 바꿉니다.",
    image: serviceImages.kitchen,
    alt: "디자인크림 부분 리모델링 사례",
    features: [
      "주방 리모델링 (싱크대, 가전 배치 최적화)",
      "욕실 리모델링 (방수, 타일, 위생기구)",
      "거실 개선 (벽면, 조명, 수납공간)",
      "침실 리뉴얼 (벽지, 바닥재, 붙박이장)",
      "발코니 확장 및 인테리어",
    ],
  },
  {
    id: "03",
    title: "인테리어 컨설팅",
    english: "Consulting",
    description:
      "전문가의 시선으로 현재 공간을 분석하고, 개선 방향과 스타일링 아이디어를 제안합니다. 어떻게 꾸며야 할지 고민되는 분께 가장 필요한 서비스입니다.",
    image: serviceImages.consulting,
    alt: "디자인크림 인테리어 컨설팅 사례",
    features: [
      "공간 분석 및 문제점 진단",
      "디자인 방향성 제안",
      "가구 배치 및 스타일링 조언",
      "컬러 팔레트 추천",
      "예산에 맞는 개선 우선순위 설정",
    ],
  },
];

const processList = [
  { title: "초기 미팅", description: "고객의 니즈와 예산, 색상 취향을 파악합니다." },
  { title: "디자인 제안", description: "요구사항을 반영한 디자인 컨셉을 제안합니다." },
  { title: "견적 및 계약", description: "투명한 견적을 제공하고 계약을 진행합니다." },
  { title: "공정별 계획", description: "체계적인 공정 계획으로 시공을 준비합니다." },
  { title: "시공 진행", description: "각 공정에 충분한 시간을 두고 꼼꼼하게 시공합니다." },
  { title: "품질 검수", description: "완공 전 고객과 함께 품질을 확인합니다." },
  { title: "완공 및 AS", description: "완공 후에도 책임감 있는 AS를 제공합니다." },
];

const faqList = [
  {
    question: "인테리어 공사 기간은 얼마나 소요되나요?",
    answer:
      "공사 범위와 규모에 따라 다르지만, 일반적으로 아파트 전체 시공의 경우 약 4–6주, 부분 리모델링은 2–3주 정도 소요됩니다. 정확한 일정은 초기 상담 시 자세히 안내해 드립니다.",
  },
  {
    question: "견적은 어떻게 산출되나요?",
    answer:
      "현장 방문을 통해 정확한 치수 측정과 고객님의 요구사항을 반영하여 견적을 산출합니다. 디자인크림은 계약 후 추가 비용이 발생하지 않도록 초기 견적에 모든 항목을 투명하게 포함시킵니다.",
  },
  {
    question: "공사 중에 변경사항이 생기면 어떻게 되나요?",
    answer:
      "공사 중 변경사항은 담당 디자이너와 상담 후 반영 여부를 결정합니다. 변경으로 인한 추가 비용이나 공기 연장이 필요한 경우, 사전에 충분히 설명드리고 동의를 구한 후 진행합니다.",
  },
  {
    question: "하자 보수는 어떻게 이루어지나요?",
    answer:
      "완공 후 1년간 무상 하자 보수를 제공합니다. 시공 과정에서 발생할 수 있는 모든 하자에 대해 책임지고 신속하게 처리해 드립니다.",
  },
  {
    question: "인테리어 상담은 어떻게 신청하나요?",
    answer:
      "웹사이트 문의/연락처 페이지를 통해 상담 신청이 가능합니다. 전화나 이메일로도 문의 주시면 빠르게 답변 드리고, 무료 현장 방문 상담을 진행합니다.",
  },
];

const Services = () => {
  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            고객의 라이프스타일에
            <br className="hidden sm:block" /> 맞춘 인테리어
          </>
        }
        description="전체 시공부터 부분 리모델링, 컨설팅까지. 18년의 경험으로 고객님의 공간에 가장 잘 맞는 방법을 찾아드립니다."
      />

      {/* Services list */}
      <section className="section-padding bg-paper">
        <div className="container-custom space-y-20 md:space-y-28">
          {servicesList.map((service, index) => (
            <article
              key={service.id}
              className="grid items-center gap-10 md:grid-cols-12 md:gap-14"
            >
              <div
                className={`md:col-span-7 ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-ivory-deep">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className={`md:col-span-5 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm tracking-[0.2em] text-bronze">
                    {service.id}
                  </span>
                  <span className="h-px flex-1 bg-hairline" />
                  <span className="text-[10px] uppercase tracking-[0.24em] text-stone">
                    {service.english}
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.3] tracking-editorial">
                  {service.title}
                </h2>
                <p className="mt-5 break-keep text-[13px] leading-[1.95] text-stone">
                  {service.description}
                </p>

                <ul className="mt-7 divide-y divide-hairline border-y border-hairline">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 py-2.5 text-[13px] leading-relaxed text-ink-soft break-keep"
                    >
                      <span className="mt-2 h-px w-4 shrink-0 bg-bronze/70" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="flex flex-col gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-bronze/60" />
                <p className="eyebrow">Process</p>
              </div>
              <h2 className="section-title mt-6">진행 과정</h2>
            </div>
            <p className="max-w-sm break-keep text-[13px] leading-[1.95] text-stone md:text-right">
              체계적인 일곱 단계로, 소중한 공간을 아름답고 실용적으로 바꿉니다.
            </p>
          </div>

          <ol className="mt-10 grid border-l border-t border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {processList.map((process, index) => (
              <li
                key={process.title}
                className="group border-b border-r border-hairline p-6 transition-colors duration-500 hover:bg-paper"
              >
                <span className="font-display text-xl tracking-[0.16em] text-bronze/70 transition-colors group-hover:text-bronze">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-base text-ink">{process.title}</h3>
                <p className="mt-2 break-keep text-[12px] leading-[1.85] text-stone">
                  {process.description}
                </p>
              </li>
            ))}

            <li className="border-b border-r border-hairline bg-espresso p-6 text-ivory">
              <span className="text-[10px] uppercase tracking-[0.24em] text-bronze-light">
                Start
              </span>
              <h3 className="mt-4 font-serif text-base">첫 상담은 무료입니다</h3>
              <p className="mt-2 break-keep text-[12px] leading-[1.85] text-stone-light">
                현장 방문 상담으로 예산과 일정을 함께 정리합니다.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:text-bronze-light"
              >
                상담 신청
                <ArrowRight className="h-3 w-3" />
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-paper">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">FAQ</p>
              <h2 className="section-subtitle mt-5">자주 묻는 질문</h2>
              <p className="mt-5 max-w-xs break-keep text-[13px] leading-[1.95] text-stone">
                궁금한 점이 더 있으시면 전화나 이메일로 편하게 문의해 주세요.
              </p>
              <Link to="/contact" className="link-line mt-7">
                문의하기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="divide-y divide-hairline border-y border-hairline">
                {faqList.map((faq) => (
                  <details key={faq.question} className="group">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                      <span className="text-[14px] leading-relaxed text-ink break-keep">
                        {faq.question}
                      </span>
                      <Plus
                        className="mt-1 h-4 w-4 shrink-0 text-bronze transition-transform duration-300 group-open:rotate-45"
                        strokeWidth={1.5}
                      />
                    </summary>
                    <p className="pb-6 pr-8 break-keep text-[13px] leading-[1.95] text-stone">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-espresso py-20 text-ivory md:py-24">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="eyebrow-light">Consultation</p>
              <h2 className="mt-5 font-serif text-[clamp(1.7rem,3.6vw,2.5rem)] font-light leading-[1.3] tracking-editorial">
                우리 집에 맞는 방법이
                <br className="hidden sm:block" /> 궁금하시다면
              </h2>
              <p className="mt-5 max-w-md break-keep text-[13px] leading-[1.95] text-stone-light">
                무료 상담을 통해 공간에 맞는 최적의 인테리어 솔루션을 찾아드립니다.
              </p>
            </div>
            <Link to="/contact" className="pill-bronze shrink-0 px-8 py-3.5">
              무료 상담 신청하기
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
