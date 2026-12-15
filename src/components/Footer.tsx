import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-espresso text-ivory">
      <div className="container-custom py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Wordmark */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex flex-col leading-none">
              <span className="font-display text-[21px] font-medium uppercase tracking-[0.34em] text-ivory">
                Design Cream
              </span>
              <span className="mt-2 text-[9px] uppercase tracking-[0.42em] text-stone">
                Interior Studio
              </span>
            </Link>
            <p className="mt-8 max-w-xs break-keep text-[13px] leading-[1.95] text-stone-light">
              인테리어를 넘어 사람 자체와 맞닿은 공간 디자인. 18년의 경험으로 그 집에 사는
              사람의 하루를 설계합니다.
            </p>
            <a
              href="https://blog.naver.com/laillic"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-bronze-light transition-colors hover:text-ivory"
            >
              Naver Blog
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-bronze-light">Menu</h3>
            <ul className="mt-6 space-y-3.5 text-[13px] text-stone-light">
              {[
                { to: "/about", label: "회사소개" },
                { to: "/services", label: "서비스 안내" },
                { to: "/portfolio", label: "포트폴리오" },
                { to: "/contact", label: "문의 / 연락처" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-bronze-light">Contact</h3>
            <dl className="mt-6 space-y-3.5 text-[13px] text-stone-light">
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-stone">대표</dt>
                <dd className="text-ivory/85">나경화</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-stone">전화</dt>
                <dd>
                  <a href="tel:+821062765219" className="transition-colors hover:text-ivory">
                    010-6276-5219
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-stone">이메일</dt>
                <dd>
                  <a
                    href="mailto:laillic@naver.com"
                    className="break-all transition-colors hover:text-ivory"
                  >
                    laillic@naver.com
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-stone">블로그</dt>
                <dd>
                  <a
                    href="https://blog.naver.com/laillic"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-ivory"
                  >
                    blog.naver.com/laillic
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[11px] tracking-[0.08em] text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 디자인크림 (DESIGN CREAM). All rights reserved.</p>
          <p className="uppercase tracking-[0.24em] text-stone/70">Apartment interior studio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
