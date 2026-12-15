import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const approaches = [
  {
    id: "01",
    title: "고객의 색을 먼저 읽습니다",
    body: "초기 미팅에서 색상 취향을 세밀하게 파악합니다. 좋아하는 색과 편안함을 느끼는 색은 다를 수 있으니까요. 그 차이에서 디자인 방향이 시작됩니다.",
  },
  {
    id: "02",
    title: "생활을 분석합니다",
    body: "생활 패턴, 취미, 가족 구성까지 종합적으로 살펴 일상에 최적화된 공간을 계획합니다. 예쁜 집보다 오래 편한 집을 목표로 합니다.",
  },
  {
    id: "03",
    title: "디테일에 집중합니다",
    body: "눈에 보이지 않는 부분까지 계획하고 시공합니다. 마감의 차이가 10년 뒤의 집을 결정한다고 믿습니다.",
  },
  {
    id: "04",
    title: "정직한 견적, 투명한 진행",
    body: "계약 후 추가 비용이 발생하지 않도록 처음부터 모든 항목을 담아 견적을 드리고, 모든 공정 과정을 투명하게 공유합니다.",
  },
];

const credentials = [
  { label: "경력", value: "인테리어 18년" },
  { label: "이전", value: "LG 근무 · 인테리어 전문지 코디네이터 3년" },
  { label: "현장", value: "모든 현장 대표 직접 관리" },
];

const About = () => {
  return (
    <main>
      <PageHeader
        eyebrow="About the studio"
        title={
          <>
            시공자는 그 집에 며칠,
            <br className="hidden sm:block" /> 고객은 그 집에서 10년을 삽니다
          </>
        }
        description="18년의 경험으로 쌓아온 디자인크림의 철학과 가치를 소개합니다."
      />

      {/* Vision */}
      <section className="section-padding bg-paper">
        <div className="container-custom">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden bg-ivory-deep">
                  <img
                    src="/images/about/527.jpg"
                    alt="디자인크림이 시공한 공간의 디테일"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 right-0 max-w-[220px] bg-ivory px-6 py-5 sm:-right-6">
                  <p className="font-serif text-[13px] leading-[1.8] text-ink-soft break-keep">
                    “정직한 견적과 완벽한 시공으로 신뢰를 쌓아갑니다”
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow">Our vision</p>
              <h2 className="section-subtitle mt-5">
                인테리어를 넘어,
                <br className="hidden sm:block" /> 삶과 맞닿은 공간을 설계합니다
              </h2>
              <p className="body-copy mt-7 break-keep">
                디자인크림은 인테리어를 단순한 공간 꾸미기가 아니라, 고객의 삶과 직접 맞닿아 있는
                일이라고 생각합니다. 일상에서 느끼는 감정과 필요에 집중해 기능적이면서도 아름다운
                공간을 만듭니다.
              </p>
              <p className="body-copy mt-4 break-keep">
                그렇기에 눈에 보이지 않는 부분까지 꼼꼼하게 시공해 하자를 줄이고, 공정마다 충분한
                시간을 배정합니다. 빠르게 끝내는 일보다 오래 견디는 집이 우리의 기준입니다.
              </p>

              <figure className="mt-9 border-l border-bronze/50 pl-6">
                <blockquote className="font-serif text-lg leading-[1.85] text-ink-soft break-keep">
                  “시공자는 그 집에서 며칠 동안만 있는 거지만, 고객님은 10년을 살 수도 있는
                  거예요. 우리가 조금 더 고생하면 거주자는 10년 동안 편히 살 수 있는 거죠.”
                </blockquote>
                <figcaption className="mt-4 text-[11px] uppercase tracking-[0.24em] text-stone">
                  나경화 · 대표
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* CEO */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 lg:order-2">
              <div className="aspect-[4/3] overflow-hidden bg-ivory-deep">
                <img
                  src="/images/about/ceo.jpg"
                  alt="디자인크림 나경화 대표"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-1">
              <p className="eyebrow">The founder</p>
              <h2 className="section-subtitle mt-5">
                대표 <span className="text-bronze">나경화</span>
              </h2>
              <p className="body-copy mt-7 break-keep">
                LG에서의 근무 경험과 인테리어 전문 잡지사에서 코디네이터로 3년간 일한 뒤, 직접
                인테리어 사업을 시작했습니다. 18년간 쌓아온 경험으로 고객의 니즈를 정확히 읽고,
                실현 가능한 디자인으로 옮기는 일을 합니다.
              </p>
              <p className="body-copy mt-4 break-keep">
                모든 현장을 직접 관리하며, 고객과 긴밀하게 소통해 최선의 결과를 만드는 것을
                가장 중요한 가치로 삼고 있습니다.
              </p>

              <dl className="mt-10 divide-y divide-hairline border-y border-hairline">
                {credentials.map((item) => (
                  <div key={item.label} className="flex gap-6 py-4">
                    <dt className="w-14 shrink-0 text-[10px] uppercase tracking-[0.24em] text-stone">
                      {item.label}
                    </dt>
                    <dd className="text-[13px] leading-relaxed text-ink-soft break-keep">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-padding bg-paper">
        <div className="container-custom">
          <div className="flex flex-col gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-bronze/60" />
                <p className="eyebrow">How we work</p>
              </div>
              <h2 className="section-title mt-6">디자인 접근 방식</h2>
            </div>
            <p className="max-w-sm break-keep text-[13px] leading-[1.95] text-stone md:text-right">
              고객 중심의 프로세스로, 취향에서 시작해 마감에서 끝나는 디자인을 만듭니다.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-0 md:grid-cols-2">
            {approaches.map((item) => (
              <div
                key={item.id}
                className="group border-b border-hairline py-9 transition-colors duration-500 hover:bg-ivory/60 md:px-6"
              >
                <div className="flex items-start gap-5">
                  <span className="font-display text-2xl leading-none text-bronze/70 transition-colors duration-500 group-hover:text-bronze">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-ink">{item.title}</h3>
                    <p className="mt-3 break-keep text-[13px] leading-[1.95] text-stone">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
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
                디자인크림과 함께
                <br className="hidden sm:block" /> 당신의 공간을 바꿔보세요
              </h2>
              <p className="mt-5 max-w-md break-keep text-[13px] leading-[1.95] text-stone-light">
                18년의 노하우로 완성되는 공간 디자인. 지금 무료 상담으로 새로운 시작을
                준비하세요.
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

export default About;
