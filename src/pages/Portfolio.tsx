import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import PortfolioCard from "@/components/PortfolioCard";
import PortfolioDialog from "@/components/PortfolioDialog";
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
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-cream-light py-20 md:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Portfolio
            </p>
            <h1 className="text-4xl font-serif md:text-5xl lg:text-6xl">포트폴리오</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground break-keep">
              디자인크림이 18년 동안 직접 만나고, 함께 지어온 집들입니다.
              <br className="hidden md:block" />
              네이버 블로그에 차곡차곡 기록해 온 실제 시공 현장을 사진과 이야기로 만나보세요.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 text-center">
            {[
              { value: `${portfolioCount}곳`, label: "실제 시공 사례" },
              { value: portfolioPhotoTotal.toLocaleString("ko-KR"), label: "현장 사진" },
              { value: portfolioYearRange, label: "시공 연도" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-white/60 px-2 py-5 ring-1 ring-gold/15">
                <p className="font-serif text-lg text-gold-dark md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-custom">
          {/* Filters */}
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => changeFilter(filter.id)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    activeFilter === filter.id
                      ? "bg-gold text-white shadow-sm"
                      : "bg-cream-light text-muted-foreground hover:bg-gold/10"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={keyword}
                onChange={(event) => changeKeyword(event.target.value)}
                placeholder="단지명 · 동네로 검색"
                aria-label="포트폴리오 검색"
                className="w-full rounded-full border border-gold/25 bg-cream-light/60 py-2.5 pl-9 pr-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold focus:bg-white"
              />
            </div>
          </div>

          <p className="mb-6 text-sm text-muted-foreground">
            전체 {portfolioCount}건 중 <span className="text-foreground">{filtered.length}건</span>
            {filtered.length > shown.length ? ` · ${shown.length}건 표시 중` : ""}
          </p>

          {shown.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((project) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  onOpen={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                조건에 맞는 시공 사례가 없습니다.
              </p>
              <Button
                variant="outline"
                className="mt-5 border-gold/40"
                onClick={() => {
                  changeFilter("all");
                  changeKeyword("");
                }}
              >
                전체 사례로 돌아가기
              </Button>
            </div>
          )}

          {shown.length < filtered.length && (
            <div className="mt-14 text-center">
              <Button
                variant="outline"
                className="border-gold/40 px-8 py-6 text-base hover:bg-gold/10"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                시공 사례 더 보기 ({filtered.length - shown.length}건)
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream-dark py-16 md:py-20">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl">우리 집은 어떻게 바뀔까요?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground break-keep">
            같은 평형이라도 사는 사람에 따라 집은 달라집니다. 지금 집의 조건과 가족의 생활 방식을
            듣고, 가장 잘 어울리는 방향을 함께 그려보겠습니다.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild className="bg-gold px-8 py-6 text-base text-white hover:bg-gold-dark">
              <Link to="/contact">상담 신청하기</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-gold/40 px-8 py-6 text-base hover:bg-white/60"
            >
              <a href="https://blog.naver.com/laillic" target="_blank" rel="noopener noreferrer">
                네이버 블로그 둘러보기
              </a>
            </Button>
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
