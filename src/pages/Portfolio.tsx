import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import PortfolioCard from "@/components/PortfolioCard";
import PortfolioDialog from "@/components/PortfolioDialog";
import PageHeader from "@/components/PageHeader";
import {
  portfolioCount,
  portfolioPhotoTotal,
  portfolioProjects,
  portfolioYearRange,
  type PortfolioProject,
} from "@/data/portfolioData";

interface Filter {
  id: string;
  label: string;
  test: (project: PortfolioProject) => boolean;
}

const pyeong = (project: PortfolioProject) => project.areaPyeong ?? 0;

const filters: Filter[] = [
  { id: "all", label: "전체", test: () => true },
  { id: "under20", label: "20평 이하", test: (p) => p.areaPyeong !== null && pyeong(p) < 20 },
  { id: "20", label: "20평대", test: (p) => pyeong(p) >= 20 && pyeong(p) < 30 },
  { id: "30", label: "30평대", test: (p) => pyeong(p) >= 30 && pyeong(p) < 40 },
  { id: "over40", label: "40평 이상", test: (p) => pyeong(p) >= 40 },
  {
    id: "nowon",
    label: "노원·도봉",
    test: (p) => p.district === "노원구" || p.district === "도봉구",
  },
  { id: "newlywed", label: "신혼부부", test: (p) => p.tags.includes("신혼부부") },
  { id: "family", label: "자녀 있는 집", test: (p) => p.tags.includes("자녀 있는 집") },
];

const PAGE_SIZE = 18;

const stats = [
  { value: `${portfolioCount}`, unit: "곳", label: "실제 시공 사례" },
  { value: portfolioPhotoTotal.toLocaleString("ko-KR"), unit: "장", label: "현장 사진" },
  { value: portfolioYearRange, unit: "", label: "시공 연도" },
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filtered = useMemo(() => {
    const filter = filters.find((item) => item.id === activeFilter) ?? filters[0];
    const query = keyword.trim().toLowerCase();

    return portfolioProjects.filter((project) => {
      if (!filter.test(project)) return false;
      if (!query) return true;
      const haystack = [
        project.complexName,
        project.region,
        project.district,
        project.dong,
        project.title,
        project.family ?? "",
        project.concept ?? "",
        project.highlights.join(" "),
        project.period,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeFilter, keyword]);

  const shown = filtered.slice(0, visibleCount);

  const changeFilter = (id: string) => {
    setActiveFilter(id);
    setVisibleCount(PAGE_SIZE);
  };

  const changeKeyword = (value: string) => {
    setKeyword(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <main>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            18년 동안 지어온 집들,
            <br className="hidden sm:block" /> 사진으로 남긴 기록
          </>
        }
        description="네이버 블로그에 기록해 온 실제 시공 현장을 사진과 이야기로 정리했습니다."
      />

      {/* Stats */}
      <section className="border-b border-hairline bg-ivory">
        <div className="container-custom">
          <dl className="grid grid-cols-3 divide-x divide-hairline">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col px-4 py-7 first:pl-0 last:pr-0 sm:px-8"
              >
                <dt className="order-2 mt-3 text-[10px] uppercase tracking-[0.22em] text-stone">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-none text-ink">
                  {stat.value}
                  {stat.unit ? (
                    <span className="ml-1 font-sans text-[11px] tracking-[0.1em] text-stone">
                      {stat.unit}
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-paper py-14 md:py-20">
        <div className="container-custom">
          {/* Filters + search */}
          <div className="flex flex-col gap-6 border-b border-hairline pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => changeFilter(filter.id)}
                  aria-pressed={activeFilter === filter.id}
                  className={`rounded-full border px-4 py-2 text-[12px] tracking-[0.04em] transition-all duration-300 ${
                    activeFilter === filter.id
                      ? "border-ink bg-ink text-ivory"
                      : "border-hairline bg-transparent text-stone hover:border-bronze/50 hover:text-ink"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <Search
                className="absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={keyword}
                onChange={(event) => changeKeyword(event.target.value)}
                placeholder="단지명 · 동네로 검색"
                aria-label="포트폴리오 검색"
                className="w-full border-0 border-b border-hairline bg-transparent py-2.5 pl-6 text-[13px] text-ink outline-none transition-colors placeholder:text-stone/60 focus:border-bronze"
              />
            </div>
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-stone">
            전체 {portfolioCount}건 중 <span className="text-ink">{filtered.length}건</span>
            {filtered.length > shown.length ? ` · ${shown.length}건 표시 중` : ""}
          </p>

          {shown.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((project) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  onOpen={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="font-serif text-lg text-ink">조건에 맞는 시공 사례가 없습니다.</p>
              <p className="mt-3 text-[13px] text-stone">
                검색어를 줄이거나 다른 조건으로 다시 찾아보세요.
              </p>
              <button
                type="button"
                className="pill-outline mt-7"
                onClick={() => {
                  changeFilter("all");
                  changeKeyword("");
                }}
              >
                전체 사례로 돌아가기
              </button>
            </div>
          )}

          {shown.length < filtered.length && (
            <div className="mt-16 text-center">
              <button
                type="button"
                className="pill-outline px-8 py-3.5"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                시공 사례 더 보기 ({filtered.length - shown.length}건)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-espresso py-20 text-ivory md:py-24">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="eyebrow-light">Next project</p>
              <h2 className="mt-5 font-serif text-[clamp(1.7rem,3.6vw,2.5rem)] font-light leading-[1.3] tracking-editorial">
                우리 집은 어떻게
                <br className="hidden sm:block" /> 바뀔 수 있을까요
              </h2>
              <p className="mt-5 max-w-md break-keep text-[13px] leading-[1.95] text-stone-light">
                같은 평형이라도 사는 사람에 따라 집은 달라집니다. 지금 집의 조건과 가족의 생활
                방식을 듣고, 가장 잘 어울리는 방향을 함께 그려보겠습니다.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="pill-bronze px-8 py-3.5">
                상담 신청하기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="https://blog.naver.com/laillic"
                target="_blank"
                rel="noopener noreferrer"
                className="pill border border-white/25 px-8 py-3.5 text-ivory/85 hover:border-white/60 hover:text-ivory"
              >
                네이버 블로그
              </a>
            </div>
          </div>
        </div>
      </section>

      <PortfolioDialog
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </main>
  );
};

export default Portfolio;
