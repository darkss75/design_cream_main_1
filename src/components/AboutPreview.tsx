import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { portfolioCount, portfolioPhotoTotal } from "@/data/portfolioData";

const stats = [
  { value: "18", suffix: "+", label: "Years", ko: "인테리어 외길" },
  { value: String(portfolioCount), suffix: "+", label: "Projects", ko: "실제 시공 사례" },
  {
    value: portfolioPhotoTotal.toLocaleString("ko-KR"),
    suffix: "+",
    label: "Photos",
    ko: "현장 기록",
  },
];

const AboutPreview = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-custom">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden bg-ivory-deep">
                <img
                  src="/images/about/528.jpg"
                  alt="디자인크림의 시공 현장"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 right-0 bg-ivory px-6 py-5 sm:-right-6">
                <p className="font-display text-3xl leading-none tracking-[0.06em] text-bronze">
                  Before
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-stone">
                  Site · 시공 전
                </p>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze/60" />
              <p className="eyebrow">About the studio</p>
            </div>

            <h2 className="section-title mt-6">
              시공자는 그 집에 며칠,
              <br className="hidden sm:block" /> 고객은 그 집에서{" "}
              <span className="text-bronze">10년</span>을 삽니다
            </h2>

            <p className="body-copy mt-7 max-w-xl break-keep">
              디자인크림은 18년간 아파트 인테리어만 걸어온 스튜디오입니다. LG에서의 근무와
              인테리어 전문지 코디네이터 경험을 바탕으로, 나경화 대표가 상담부터 마지막 검수까지
              모든 현장을 직접 관리합니다.
            </p>
            <p className="body-copy mt-4 max-w-xl break-keep">
              색을 고르는 일에서 시작해 가족의 생활 패턴을 읽고, 눈에 보이지 않는 마감까지
              챙기는 것. 우리가 조금 더 고생하면 거주자가 10년을 편히 살 수 있다고 믿습니다.
            </p>

            {/* 대표 인용구 */}
            <figure className="mt-10 border-l border-bronze/50 pl-6">
              <blockquote className="font-serif text-lg leading-[1.85] text-ink-soft break-keep sm:text-xl">
                “시공자는 그 집에서 며칠 동안만 있는 거지만, 고객님은 10년을 살 수도 있는
                거예요. 우리가 조금 더 고생하면 거주자는 10년 동안 편히 살 수 있는 거죠.”
              </blockquote>
              <figcaption className="mt-4 text-[11px] uppercase tracking-[0.24em] text-stone">
                나경화 · 대표
              </figcaption>
            </figure>

            {/* Stats */}
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-hairline pt-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col border-l border-hairline pl-4 first:border-0 first:pl-0"
                >
                  <dt className="order-2 mt-3 text-[10px] uppercase tracking-[0.24em] text-stone">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-[clamp(1.7rem,4vw,2.6rem)] leading-none text-ink">
                    {stat.value}
                    <span className="text-bronze">{stat.suffix}</span>
                  </dd>
                  <p className="order-3 mt-1 text-[11px] text-stone/80">{stat.ko}</p>
                </div>
              ))}
            </dl>

            <Link to="/about" className="link-line mt-10">
              디자인크림 이야기
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
