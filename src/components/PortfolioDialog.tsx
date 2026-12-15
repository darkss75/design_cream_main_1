import { useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Ruler,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import PortfolioImage from "@/components/PortfolioImage";
import type { PortfolioProject } from "@/data/portfolioData";

interface PortfolioDialogProps {
  project: PortfolioProject | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MetaItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-2">
    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium leading-snug break-keep">{value}</dd>
    </div>
  </div>
);

const PortfolioDialog = ({ project, open, onOpenChange }: PortfolioDialogProps) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [project?.id]);

  const gallery: string[] = project
    ? ([project.thumbnail, ...project.images].filter(Boolean) as string[])
    : [];

  useEffect(() => {
    if (!open || gallery.length < 2) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      } else if (event.key === "ArrowRight") {
        setIndex((prev) => (prev + 1) % gallery.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, gallery.length]);

  if (!project) return null;

  const total = gallery.length;
  const safeIndex = total === 0 ? 0 : Math.min(index, total - 1);
  const currentImage = total > 0 ? gallery[safeIndex] : null;
  const goPrev = () => setIndex((prev) => (total === 0 ? 0 : (prev - 1 + total) % total));
  const goNext = () => setIndex((prev) => (total === 0 ? 0 : (prev + 1) % total));

  const areaLabel = project.areaPyeong
    ? `${project.pyeongLabel}${project.areaM2 ? ` (${project.areaM2}㎡)` : ""}`
    : project.pyeongLabel;

  const chips = [project.concept, ...project.highlights].filter(
    (chip): chip is string => Boolean(chip),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1.25rem)] max-w-5xl max-h-[92vh] gap-0 overflow-y-auto border-gold/20 bg-cream-light p-0 sm:rounded-xl [&>button]:right-3 [&>button]:top-3 [&>button]:z-30 [&>button]:rounded-full [&>button]:bg-white/95 [&>button]:p-2 [&>button]:text-foreground [&>button]:opacity-100 [&>button]:shadow-md [&>button]:hover:bg-white">
        <div className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          {/* Gallery */}
          <div className="flex flex-col bg-neutral-900">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[320px] md:flex-1">
              <PortfolioImage
                key={currentImage ?? "empty"}
                src={currentImage}
                alt={`${project.complexName} ${project.pyeongLabel} 시공 사진 ${safeIndex + 1}`}
                label={`${project.complexName}\n사진은 네이버 블로그에서 보실 수 있습니다`}
                loading="eager"
                className="absolute inset-0 h-full w-full object-contain"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="이전 사진"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white transition-colors hover:bg-black/70"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="다음 사진"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white transition-colors hover:bg-black/70"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <span className="absolute bottom-2 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs text-white">
                    {safeIndex + 1} / {total}
                  </span>
                </>
              )}
            </div>

            {total > 1 && (
              <div className="flex shrink-0 gap-2 overflow-x-auto bg-black/80 p-3">
                {gallery.map((image, i) => (
                  <button
                    key={`${project.id}-${i}`}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${i + 1}번째 사진 보기`}
                    className={`h-14 w-14 shrink-0 overflow-hidden rounded transition-opacity ${
                      i === safeIndex
                        ? "ring-2 ring-gold opacity-100"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <PortfolioImage
                      src={image}
                      alt=""
                      label=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5 p-6 md:p-8">
            <DialogHeader className="space-y-2 text-left">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                시공 사례 · {project.period}
              </span>
              <DialogTitle className="font-serif text-2xl leading-snug md:text-[28px]">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {project.description}
              </DialogDescription>
            </DialogHeader>

            <dl className="grid grid-cols-2 gap-4 rounded-lg bg-white/70 p-4 ring-1 ring-gold/15">
              <MetaItem icon={MapPin} label="위치" value={project.region || "미기재"} />
              <MetaItem icon={Ruler} label="면적" value={areaLabel} />
              <MetaItem icon={CalendarDays} label="시공 시기" value={project.period} />
              <MetaItem icon={Users} label="가족 구성" value={project.family || "미기재"} />
            </dl>

            {project.previewStory ? (
              <div>
                <h4 className="mb-2 font-serif text-lg">대표의 시공 이야기</h4>
                <p className="whitespace-pre-line text-[15px] leading-[1.85] text-foreground/85 break-keep">
                  {project.previewStory}
                </p>
              </div>
            ) : (
              <p className="text-[15px] leading-[1.85] text-muted-foreground break-keep">
                사진으로 남긴 {project.complexName} {project.pyeongLabel} 시공 현장입니다. 현장의
                디테일과 전체 시공 과정은 네이버 블로그에서 이어서 보실 수 있습니다.
              </p>
            )}

            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-gold/10 px-3 py-1 text-xs text-[#8a6d1f]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            <Button
              asChild
              className="mt-auto w-full bg-gold py-6 text-[15px] text-white hover:bg-gold-dark"
            >
              <a href={project.blogUrl} target="_blank" rel="noopener noreferrer">
                네이버 블로그에서 전체 시공기 보기 ({project.photoCount}장)
                <ExternalLink className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioDialog;
