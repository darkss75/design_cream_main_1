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
  <div className="flex items-start gap-2.5">
    <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" strokeWidth={1.5} />
    <div className="min-w-0">
      <dt className="text-[10px] uppercase tracking-[0.2em] text-stone">{label}</dt>
      <dd className="mt-1 text-[13px] font-medium leading-snug text-ink break-keep">{value}</dd>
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
      <DialogContent className="max-h-[92vh] w-[calc(100vw-1.25rem)] max-w-5xl gap-0 overflow-y-auto rounded-none border border-hairline bg-paper p-0 shadow-2xl [&>button]:right-3 [&>button]:top-3 [&>button]:z-30 [&>button]:rounded-full [&>button]:bg-paper/95 [&>button]:p-2 [&>button]:text-ink [&>button]:opacity-100 [&>button]:hover:bg-white">
        <div className="grid md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          {/* Gallery */}
          <div className="flex flex-col bg-espresso">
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
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white transition-colors hover:border-white/70 hover:bg-black/60"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="다음 사진"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white transition-colors hover:border-white/70 hover:bg-black/60"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] tracking-[0.18em] text-white/90 backdrop-blur-sm">
                    {String(safeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                </>
              )}
            </div>

            {total > 1 && (
              <div className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto border-t border-white/10 bg-espresso p-3">
                {gallery.map((image, i) => (
                  <button
                    key={`${project.id}-${i}`}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${i + 1}번째 사진 보기`}
                    className={`h-14 w-14 shrink-0 overflow-hidden transition-opacity ${
                      i === safeIndex
                        ? "opacity-100 ring-1 ring-bronze-light"
                        : "opacity-45 hover:opacity-90"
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
          <div className="flex flex-col gap-6 p-6 md:p-8">
            <DialogHeader className="space-y-3 text-left">
              <span className="text-[10px] uppercase tracking-[0.28em] text-bronze">
                시공 사례 · {project.period}
              </span>
              <DialogTitle className="font-serif text-[22px] leading-snug tracking-editorial md:text-[26px]">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-[13px] leading-[1.85] text-stone break-keep">
                {project.description}
              </DialogDescription>
            </DialogHeader>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 border-y border-hairline py-5">
              <MetaItem icon={MapPin} label="위치" value={project.region || "미기재"} />
              <MetaItem icon={Ruler} label="면적" value={areaLabel} />
              <MetaItem icon={CalendarDays} label="시공 시기" value={project.period} />
              <MetaItem icon={Users} label="가족 구성" value={project.family || "미기재"} />
            </dl>

            {project.previewStory ? (
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-ink">
                  <span className="h-px w-5 bg-bronze/60" />
                  대표의 시공 이야기
                </h4>
                <p className="whitespace-pre-line text-[14px] leading-[1.95] text-ink-soft break-keep">
                  {project.previewStory}
                </p>
              </div>
            ) : (
              <p className="text-[14px] leading-[1.95] text-stone break-keep">
                사진으로 남긴 {project.complexName} {project.pyeongLabel} 시공 현장입니다. 현장의
                디테일과 전체 시공 과정은 네이버 블로그에서 이어서 보실 수 있습니다.
              </p>
            )}

            {chips.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-hairline px-2.5 py-1 text-[10px] tracking-[0.06em] text-stone"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            <a
              href={project.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-solid mt-auto w-full py-3.5 text-[13px]"
            >
              네이버 블로그에서 전체 시공기 보기 ({project.photoCount}장)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioDialog;
