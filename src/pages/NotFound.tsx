import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center bg-ivory pb-20 pt-32">
      <div className="container-custom">
        <div className="max-w-xl">
          <p className="eyebrow">Error 404</p>
          <p className="mt-6 font-display text-[clamp(4rem,12vw,7rem)] leading-none tracking-[0.08em] text-bronze/80">
            404
          </p>
          <h1 className="mt-6 font-serif text-[clamp(1.6rem,3.4vw,2.2rem)] leading-[1.35] tracking-editorial">
            페이지를 찾을 수 없습니다
          </h1>
          <p className="mt-5 max-w-sm break-keep text-[13px] leading-[1.95] text-stone">
            요청하신 페이지가 존재하지 않거나 다른 주소로 변경되었습니다. 홈으로 이동해 필요한
            정보를 찾아보세요.
          </p>
          <NavLink to="/" className="pill-solid mt-9 px-7 py-3.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            홈으로 돌아가기
          </NavLink>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
