import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}

/** 서브페이지 공통 상단 배너 — 웜 아이보리 + 헤어라인 */
const PageHeader = ({ eyebrow, title, description }: PageHeaderProps) => (
  <section className="border-b border-hairline bg-ivory pb-12 pt-32 md:pb-16 md:pt-40">
    <div className="container-custom">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-bronze/60" />
        <p className="eyebrow">{eyebrow}</p>
      </div>

      <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <h1 className="font-serif text-[clamp(2.1rem,4.8vw,3.4rem)] font-light leading-[1.16] tracking-editorial text-ink">
          {title}
        </h1>
        {description ? (
          <p className="max-w-sm break-keep text-[13px] leading-[1.95] text-stone md:pb-2 md:text-right">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  </section>
);

export default PageHeader;
