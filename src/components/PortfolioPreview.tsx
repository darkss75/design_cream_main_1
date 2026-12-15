import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import PortfolioImage from "@/components/PortfolioImage";
import PortfolioDialog from "@/components/PortfolioDialog";
import {
  featuredProjects,
  portfolioCount,
  type PortfolioProject,
} from "@/data/portfolioData";

const PortfolioPreview = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <h2 className="section-title">포트폴리오</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground break-keep">
          디자인크림이 완성한 고객님들의 소중한 공간을 소개합니다.
          <br className="hidden md:block" /> 각 공간은 고객의 취향과 생활 방식을 반영해
          디자인되었습니다.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden rounded-lg text-left shadow-sm transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              aria-label={`${project.title} 시공 사례 자세히 보기`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-cream-dark">
                <PortfolioImage
                  src={project.thumbnail}
                  alt={`${project.region} ${project.complexName} ${project.pyeongLabel} 인테리어`}
                  label={project.complexName}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm">
                {project.pyeongLabel}
              </span>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 pt-14">
                <p className="flex items-center gap-1.5 text-xs text-white/80">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.region} · {project.period}
                </p>
                <h3 className="mt-1 font-serif text-xl text-white">
                  {project.complexName}
                </h3>
                <p className="mt-1 text-sm text-white/85">
                  {project.family ?? project.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            className="bg-gold px-8 py-6 text-lg text-white hover:bg-gold-dark"
          >
            <Link to="/portfolio">
              포트폴리오 전체보기 ({portfolioCount}개 시공 사례)
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            네이버 블로그에 기록된 실제 시공 현장을 사진과 이야기로 정리했습니다.
          </p>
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
