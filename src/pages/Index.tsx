import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, BarChart3, Users, Globe, MessageSquare, FileText, Download, Search } from "lucide-react";
import { dictionary, groupIcons, type GroupType } from "@/data/dictionary";
import { literatureItems } from "@/data/profile";
import { useLanguage } from "@/i18n/useLanguage";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const downloadLabel = t.library?.openCta ?? "Yuklab olish";
  const [heroSearch, setHeroSearch] = useState("");
  const heroSearchPlaceholder = t.home.searchPlaceholder ?? t.dictionary.searchPlaceholder;
  const heroSearchButton = t.home.searchButton ?? "Qidirish";

  const groupKeys = Object.keys(groupIcons) as GroupType[];
  const groupCounts = groupKeys.map((group) => ({
    key: group,
    label: t.groups[group],
    icon: groupIcons[group],
    count: dictionary.filter((word) => word.group === group).length,
  }));

  const totalWords = dictionary.length;
  const totalGroups = groupKeys.length;
  const overviewCards = [
    { ...t.home.overviewCards[0], icon: BookOpen },
    { ...t.home.overviewCards[1], icon: Users },
    { ...t.home.overviewCards[2], icon: MessageSquare },
  ];

  const handleHeroSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = heroSearch.trim();
    const params = new URLSearchParams();

    if (trimmed) {
      params.set("search", trimmed);
    }

    navigate(`/dictionary${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div>
      <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary py-16 sm:py-24 scroll-mt-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="float-gentle absolute -right-12 top-12 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="float-gentle absolute -left-10 bottom-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" style={{ animationDelay: "1.2s" }} />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="section-reveal text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t.home.heroTitle}
          </h1>
          <p className="section-reveal section-delay-1 text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-2">
            {t.home.heroDescription}
          </p>
          <p className="section-reveal section-delay-2 text-white/60 text-sm mb-8">{t.home.authorLabel}: {t.home.authorName}</p>
          <form
            onSubmit={handleHeroSearch}
            className="section-reveal section-delay-3 mx-auto mb-6 flex w-full max-w-5xl flex-col gap-3 rounded-[1.9rem] border border-white/15 bg-slate-950/18 p-3 shadow-[0_26px_60px_-34px_rgba(15,23,42,0.7)] backdrop-blur-xl sm:flex-row sm:items-center"
          >
            <div className="group relative flex-1">
              <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-all duration-300 group-focus-within:scale-110 group-focus-within:text-primary" />
              <input
                type="text"
                value={heroSearch}
                onChange={(event) => setHeroSearch(event.target.value)}
                placeholder={heroSearchPlaceholder}
                className="h-14 w-full rounded-[1.35rem] border border-white/65 bg-white/96 pl-14 pr-4 text-base font-medium text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-500 hover:border-white focus:border-white focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,255,255,0.14)] sm:h-16 sm:text-lg"
              />
            </div>
            <button
              type="submit"
              className="button-polish flex h-14 shrink-0 items-center justify-center rounded-[1.35rem] bg-secondary px-7 text-base font-bold text-secondary-foreground shadow-[0_20px_45px_-26px_hsl(var(--secondary)/0.88)] sm:h-16 sm:min-w-[160px]"
            >
              {heroSearchButton}
            </button>
          </form>
          <div className="section-reveal section-delay-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/dictionary"
              className="button-polish button-primary-polish inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-primary"
            >
              <BookOpen className="h-4 w-4" />
              {t.home.primaryCta}
            </Link>
            <Link
              to="/statistics"
              className="button-polish inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
            >
              <BarChart3 className="h-4 w-4" />
              {t.home.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-28">
        <div className="container mx-auto px-4 -mt-8 relative z-20">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: t.home.stats.totalWords, value: totalWords, icon: BookOpen },
              { label: t.home.stats.groups, value: totalGroups, icon: Users },
              { label: t.home.stats.sourceLanguages, value: "7+", icon: Globe },
              { label: t.home.stats.examples, value: "284+", icon: MessageSquare },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="surface-panel card-lift section-reveal rounded-3xl border-border/80"
                  style={{ animationDelay: `${120 + index * 70}ms`, animationFillMode: "backwards" }}
                >
                  <CardContent className="flex items-center gap-3 p-4">
                    <div className="float-gentle flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10" style={{ animationDelay: `${index * 240}ms` }}>
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="section-reveal mb-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t.home.overviewEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t.home.overviewTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t.home.overviewDescription}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {overviewCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Card
                  key={card.title}
                  className="surface-panel card-lift section-reveal h-full rounded-3xl"
                  style={{ animationDelay: `${140 + index * 90}ms`, animationFillMode: "backwards" }}
                >
                  <CardContent className="space-y-4 p-5">
                    <div className="float-gentle flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10" style={{ animationDelay: `${index * 260}ms` }}>
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold">{card.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {card.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="groups" className="container mx-auto px-4 py-12 scroll-mt-28">
        <div className="section-reveal mb-6">
          <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t.home.groupsTitle}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {t.home.groupsDescription}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groupCounts.map((g, index) => (
            <Link key={g.key} to={`/dictionary?group=${g.key}`}>
              <Card
                className="surface-panel card-lift section-reveal group cursor-pointer rounded-3xl"
                style={{ animationDelay: `${120 + index * 70}ms`, animationFillMode: "backwards" }}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <span className="float-gentle text-3xl" style={{ animationDelay: `${index * 200}ms` }}>{g.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm leading-tight truncate">{g.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.home.groupCount(g.count)}</p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.14)]">
                    {g.count}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-12">
        <div className="section-reveal mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {t.home.literatureEyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t.home.literatureTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground sm:text-base">
            {t.home.literatureDescription}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {literatureItems.map((item, index) => (
            <a
              key={item.title}
              href={`/${encodeURI(item.file)}`}
              download
              className="block"
            >
              <Card
                className="surface-panel card-lift section-reveal rounded-3xl border-border/80"
                style={{ animationDelay: `${140 + index * 90}ms`, animationFillMode: "backwards" }}
              >
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="float-gentle flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10" style={{ animationDelay: `${index * 240}ms` }}>
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug text-foreground">{item.title}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span>{item.format}</span>
                      <span>-</span>
                      <span>{item.meta}</span>
                    </div>
                  </div>
                  <div className="button-polish flex shrink-0 items-center gap-2 rounded-full bg-primary/10 px-3 py-2 text-xs font-semibold text-primary">
                    <Download className="h-4 w-4" />
                    <span>{downloadLabel}</span>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
