import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/i18n/useLanguage";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-muted/40 px-4">
      <div className="surface-panel section-reveal rounded-3xl px-8 py-10 text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t.notFound.description}</p>
        <a href="/" className="button-polish button-primary-polish inline-flex rounded-2xl bg-primary px-5 py-3 font-semibold text-primary-foreground">
          {t.notFound.cta}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
