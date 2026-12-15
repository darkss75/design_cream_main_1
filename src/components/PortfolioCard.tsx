import { ArrowUpRight } from "lucide-react";
import PortfolioImage from "@/components/PortfolioImage";
import type { PortfolioProject } from "@/data/portfolioData";

interface PortfolioCardProps {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
}

const PortfolioCard = ({ project, onOpen }: PortfolioCardProps) => {
  const chips = [project.family, project.concept ?? project.highlights.slice(0, 2).join(" · ")]
    .filter((chip): chip is string => Boolean(chip && chip.trim()))
    .slice(0, 2);

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group block w-full text-left focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-bronze"
      aria-label={`${project.title} 시공 사례 자세히 보기`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep">
        <PortfolioImage
          src={project.thumbnail}
          alt={`${project.region} ${project.complexName} ${project.pyeongLabel} 인테리어 시공 사진`}
          label={project.complexName}
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
        />

        {project.areaPyeong ? (
          <span className="absolute left-3 top-3 rounded-full bg-paper/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-ink backdrop-blur-sm">
            {project.pyeongLabel}
          </span>
        ) : null}
        <span className="absolute right-3 top-3 rounded-full bg-ink/55 px-2.5 py-1 text-[10px] tracking-[0.16em] text-ivory backdrop-blur-sm">
          {project.period}
        </span>

        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15">
          <span className="flex h-11 w-11 translate-y-2 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
        <h3 className="font-serif text-lg leading-snug text-ink transition-colors duration-300 group-hover:text-bronze-dark">
          {project.complexName}
        </h3>
        <span className="shrink-0 text-[11px] tracking-[0.16em] text-stone">
          {project.photoCount}장
        </span>
      </div>
      <p className="mt-2.5 text-[12px] text-stone">
        {project.region}
        {project.housingType ? ` · ${project.housingType}` : ""}
      </p>
      {chips.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-hairline px-2.5 py-0.5 text-[10px] tracking-[0.06em] text-stone"
            >
              {chip}
            </span>
          ))}
        </div>
      )}
    </button>
  );
};

export default PortfolioCard;
