import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { to: "/about", label: "회사소개", en: "About" },
  { to: "/services", label: "서비스 안내", en: "Services" },
  { to: "/portfolio", label: "포트폴리오", en: "Portfolio" },
  { to: "/contact", label: "문의", en: "Contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHome = pathname === "/";
  // 히어로 위에서는 투명 + 화이트 텍스트, 스크롤하면 아이보리 글래스 + 다크 텍스트
  const isOverHero = isHome && !isScrolled && !isMenuOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isOverHero
          ? "bg-transparent py-6"
          : "glass-ivory py-4 shadow-[0_1px_0_0_rgba(23,22,20,0.02)]"
      }`}
    >
      <div className="container-custom flex items-center justify-between gap-6">
        {/* Wordmark */}
        <Link
          to="/"
          className="z-10 flex flex-col leading-none"
          aria-label="디자인크림 홈으로 이동"
        >
          <span
            className={`font-display text-[19px] font-medium uppercase leading-none tracking-[0.34em] transition-colors duration-500 sm:text-[21px] ${
              isOverHero ? "text-white" : "text-ink"
            }`}
          >
            Design Cream
          </span>
          <span
            className={`mt-1.5 hidden text-[9px] font-medium uppercase tracking-[0.42em] transition-colors duration-500 sm:block ${
              isOverHero ? "text-white/60" : "text-stone"
            }`}
          >
            Interior Studio
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group relative py-1 text-[13px] font-medium tracking-[0.04em] transition-colors duration-300 ${
                  isOverHero
                    ? "text-white/85 hover:text-white"
                    : "text-ink/75 hover:text-ink"
                } ${isActive && !isOverHero ? "text-ink" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    } ${isActive ? "opacity-100" : "opacity-60"}`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className={`pill hidden px-5 py-2.5 text-[12px] md:inline-flex ${
              isOverHero
                ? "border border-white/45 text-white hover:border-white hover:bg-white hover:text-ink"
                : "bg-ink text-ivory hover:bg-bronze-dark"
            }`}
          >
            상담 신청
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className={`z-10 -mr-1 p-2 md:hidden ${
              isOverHero ? "text-white" : "text-ink"
            }`}
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        className={`fixed inset-0 top-0 z-0 flex flex-col bg-ivory px-6 pb-10 pt-28 transition-all duration-500 md:hidden ${
          isMenuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="flex flex-col divide-y divide-hairline border-y border-hairline">
          {[{ to: "/", label: "홈", en: "Home" }, ...navItems].map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-baseline justify-between py-5"
            >
              <span className="font-serif text-2xl text-ink">{item.label}</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-bronze">
                {String(index + 1).padStart(2, "0")} · {item.en}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-10">
          <Link
            to="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="pill-solid w-full"
          >
            무료 상담 신청
          </Link>
          <p className="text-center text-[11px] tracking-[0.18em] text-stone">
            010-6276-5219 · laillic@naver.com
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
