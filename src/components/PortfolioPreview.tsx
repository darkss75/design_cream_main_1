import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PortfolioImage from "@/components/PortfolioImage";
import PortfolioDialog from "@/components/PortfolioDialog";
import {
  featuredProjects,
  portfolioCount,
  type PortfolioProject,
} from "@/data/portfolioData";

const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

const PortfolioPreview = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section className="section-padding bg-paper">
      <div className="container-custom">
        {/* Section header */}
        <div className="flex flex-col gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-bronze/60" />
              <p className="eyebrow">Selected works</p>
            </div>
            <h2 className="section-title mt-6 max-w-xl">
              실제로 지어온 집들,
              <br className="hidden sm:block" /> 사진으로 남긴 기록
            </h2>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:items-end">
            <p className="max-w-xs break-keep text-[13px] leading-[1.9] text-stone sm:text-right">
              네이버 블로그에 차곡차곡 쌓아온 시공 현장을 고르고, 사진과 이야기로 정리했습니다.
            </p>
            <Link to="/portfolio" className="link-line">
              전체 {portfolioCount}곳 보기
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
          {featuredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className={`group block w-full text-left focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-bronze ${
                spans[index % spans.length]
              } ${index % spans.length === 1 ? "md:mt-16" : ""}`}
              aria-label={`${project.title} 시공 사례 자세히 보기`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep">
                <PortfolioImage
                  src={project.thumbnail}
                  alt={`${project.region} ${project.complexName} ${project.pyeongLabel} 인테리어`}
                  label={project.complexName}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute right-3 top-3 rounded-full bg-paper/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-ink backdrop-blur-sm">
                  {project.pyeongLabel}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                <h3 className="font-serif text-lg leading-snug text-ink transition-colors duration-300 group-hover:text-bronze-dark sm:text-xl">
                  {project.complexName}
                </h3>
                <span className="shrink-0 text-[11px] tracking-[0.18em] text-bronze">
                  {project.period}
                </span>
              </div>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[12px] text-stone">
                <span>{project.region}</span>
                <span className="text-hairline">·</span>
                <span>
                  {project.family ??
                    project.concept ??
                    project.highlights.slice(0, 3).join(" · ")}
                </span>
              </p>
            </button>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center">
          <p className="text-[12px] leading-[1.9] text-stone break-keep">
            네이버 블로그에 기록된 실제 시공 현장을 사진과 이야기로 정리했습니다.
          </p>
          <Link to="/portfolio" className="link-line shrink-0">
            포트폴리오 전체보기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <PortfolioDialog
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </section>
  );
};

export default PortfolioPreview;
