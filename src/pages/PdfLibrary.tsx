import { Download, FileText, FolderOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  pdfLibraryCopies,
  pdfLibraryItems,
  pdfLibraryPageLabels,
} from "@/data/pdfLibrary";
import { useLanguage } from "@/i18n/useLanguage";

const PdfLibrary = () => {
  const { language, t } = useLanguage();
  const copy = t.library ?? pdfLibraryCopies[language];
  const pageLabel = t.header.pages.pdfLibrary ?? pdfLibraryPageLabels[language];
  const suggestedNames = Array.from(
    new Set(
      pdfLibraryItems
        .map((item) => item.file.split("/").pop())
        .filter((name): name is string => Boolean(name)),
    ),
  );

  return (
    <div className="container mx-auto px-4 py-10 sm:py-12">
      <div className="section-reveal max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {pageLabel}
        </p>
        <h1
          className="mt-2 text-3xl font-bold sm:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {copy.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.description}
        </p>
      </div>

      <Card className="surface-panel section-reveal section-delay-1 mt-8 rounded-3xl border-primary/20 bg-primary/5">
        <CardContent className="p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="float-gentle flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <FolderOpen className="h-5 w-5 text-primary" />
            </div>
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">
                {copy.placementTitle}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {copy.placementDescription}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {copy.placementPathLabel}:
                </span>{" "}
                <code className="rounded bg-background px-2 py-1 text-xs text-foreground">
                  {copy.placementValue}
                </code>
              </p>
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {copy.namingLabel}:
                </span>{" "}
                <div className="mt-2 flex flex-wrap gap-2">
                  {suggestedNames.map((name) => (
                    <code
                      key={name}
                      className="rounded bg-background px-2 py-1 text-xs text-foreground"
                    >
                      {name}
                    </code>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {pdfLibraryItems.map((item, index) => (
          <Card
            key={item.file}
            className="surface-panel card-lift section-reveal rounded-3xl border-border/80"
            style={{ animationDelay: `${120 + index * 70}ms`, animationFillMode: "backwards" }}
          >
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="float-gentle flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary" style={{ animationDelay: `${index * 180}ms` }}>
                  {item.letter}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="break-words font-semibold leading-snug text-foreground">
                        {item.title}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span>
                          {copy.letterLabel}: {item.letter}
                        </span>
                        <span>-</span>
                        <span>{item.size}</span>
                      </div>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                  </div>

                  <p className="mt-3 break-all text-xs text-muted-foreground">
                    /{item.file}
                  </p>

                  <a
                    href={`/${encodeURI(item.file)}`}
                    download
                    className="button-polish button-primary-polish mt-4 inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                  >
                    <Download className="h-4 w-4" />
                    {copy.openCta}
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PdfLibrary;
