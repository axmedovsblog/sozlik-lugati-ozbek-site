import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/i18n/useLanguage";

const Abbreviations = () => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="section-reveal mb-8 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{t.abbreviations.title}</h1>
      <div className="space-y-3">
        {t.abbreviations.items.map((abbr, index) => (
          <Card
            key={abbr.short}
            className="surface-panel card-lift section-reveal rounded-3xl border-border/80"
            style={{ animationDelay: `${Math.min(index, 10) * 55}ms`, animationFillMode: "backwards" }}
          >
            <CardContent className="flex items-start gap-4 p-4">
              <Badge className="shrink-0 rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground shadow-[0_14px_28px_-18px_hsl(var(--primary)/0.8)]">
                {abbr.short}
              </Badge>
              <div>
                <p className="font-semibold text-sm">{abbr.full}</p>
                {abbr.description && (
                  <p className="text-xs text-muted-foreground mt-0.5">{abbr.description}</p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Abbreviations;
