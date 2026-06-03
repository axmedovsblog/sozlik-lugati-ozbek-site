import { Card, CardContent } from "@/components/ui/card";
import {
  prefaceAuthor,
  prefaceHighlights,
  prefaceLead,
  prefaceObjective,
  prefaceSections,
} from "@/data/preface";
import { useLanguage } from "@/i18n/useLanguage";
import { Quote, Scale, Shield, Sparkles, UserRound } from "lucide-react";

const fallbackChrome = {
  eyebrow: "Author's note",
  objectiveLabel: "Core purpose",
  authorLabel: "Author",
};

const uzChrome = {
  eyebrow: "Muallif so'zboshisi",
  objectiveLabel: "Asosiy maqsad",
  authorLabel: "Muallif",
};

const highlightIcons = [Sparkles, Scale, Shield] as const;

const Preface = () => {
  const { language, t } = useLanguage();
  const chrome = language === "uz" ? uzChrome : fallbackChrome;
  const fallbackLead = t.preface.paragraphs[0] ?? "";
  const fallbackParagraphs = t.preface.paragraphs.slice(1);

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />
      <div className="absolute right-0 top-12 h-40 w-40 rounded-full bg-secondary/10 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div
              className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
              style={{ animationFillMode: "backwards" }}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {chrome.eyebrow}
              </p>
              <h1
                className="mt-3 max-w-4xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.preface.title}
              </h1>
              <p className="mt-5 max-w-4xl text-base leading-8 text-foreground/90 sm:text-lg">
                {language === "uz" ? prefaceLead : fallbackLead}
              </p>
            </div>

            <Card
              className="surface-panel card-lift border-primary/20 bg-card/90 shadow-sm animate-in fade-in-0 slide-in-from-right-4 duration-700"
              style={{ animationDelay: "120ms", animationFillMode: "backwards" }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Quote className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                      {chrome.objectiveLabel}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {language === "uz"
                        ? prefaceObjective
                        : "This section presents the academic background and purpose of the dictionary."}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {language === "uz" && (
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {prefaceHighlights.map((item, index) => {
                const Icon = highlightIcons[index];

                return (
                  <Card
                    key={item.title}
                    className="surface-panel card-lift border-border/80 bg-card/90 shadow-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
                    style={{
                      animationDelay: `${180 + index * 120}ms`,
                      animationFillMode: "backwards",
                    }}
                  >
                    <CardContent className="p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          <div className="mt-8 space-y-5">
            {language === "uz"
              ? prefaceSections.map((section, index) => (
                  <Card
                    key={section.title}
                    className="surface-panel card-lift overflow-hidden border-border/80 bg-card/95 shadow-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
                    style={{
                      animationDelay: `${320 + index * 120}ms`,
                      animationFillMode: "backwards",
                    }}
                  >
                    <CardContent className="p-6 sm:p-8">
                      <div className="flex items-start gap-4 sm:gap-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                          {(index + 1).toString().padStart(2, "0")}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-xl font-bold leading-tight">
                            {section.title}
                          </h2>
                          <div className="mt-4 space-y-4">
                            {section.paragraphs.map((paragraph) => (
                              <p
                                key={paragraph}
                                className="text-sm leading-8 text-foreground/90 sm:text-base"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              : (
                <Card
                  className="surface-panel card-lift overflow-hidden border-border/80 bg-card/95 shadow-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
                  style={{ animationDelay: "320ms", animationFillMode: "backwards" }}
                >
                  <CardContent className="p-6 sm:p-8">
                    <div className="space-y-4">
                      {fallbackParagraphs.map((paragraph, index) => (
                        <p
                          key={`${index}-${paragraph}`}
                          className="text-sm leading-8 text-foreground/90 sm:text-base"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
          </div>

          <Card
            className="surface-panel card-lift mt-8 border-primary/20 bg-gradient-to-r from-card to-primary/5 shadow-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
            style={{ animationDelay: "920ms", animationFillMode: "backwards" }}
          >
            <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <UserRound className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-muted-foreground">
                    {chrome.authorLabel}
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {prefaceAuthor}
                  </p>
                </div>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground">
                {language === "uz"
                  ? "Ushbu so'zboshi lug'atning ilmiy yo'nalishi, ijtimoiy ahamiyati va asosiy maqsadini yoritadi."
                  : "This preface outlines the scholarly direction, public relevance, and central purpose of the dictionary."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Preface;
