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
      className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      aria-label={`${project.title} 시공 사례 자세히 보기`}
    >
      <div className="relative overflow-hidden rounded-xl bg-cream-dark shadow-sm">
        <div className="aspect-[4/3] overflow-hidden">
          <PortfolioImage
            src={project.thumbnail}
            alt={`${project.region} ${project.complexName} ${project.pyeongLabel} 인테리어 시공 사진`}
            label={project.complexName}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {project.areaPyeong ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-foreground shadow-sm">
            {project.pyeongLabel}
          </span>
        ) : null}
        <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-xs text-white">
          {project.period}
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/65 via-black/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-sm text-white">사진 {project.photoCount}장 · 시공 이야기</span>
          <ArrowUpRight className="h-4 w-4 text-white" />
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-serif text-xl leading-snug group-hover:text-gold-dark">
          {project.complexName}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {project.region}
          {project.housingType ? ` · ${project.housingType}` : ""}
        </p>
        {chips.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] text-muted-foreground"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
};

export default PortfolioCard;
