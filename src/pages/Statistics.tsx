import { useMemo } from "react";
import { dictionary, type GroupType } from "@/data/dictionary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useLanguage } from "@/i18n/useLanguage";

const COLORS = [
  "hsl(0, 72%, 51%)",
  "hsl(160, 84%, 29%)",
  "hsl(35, 90%, 55%)",
  "hsl(217, 91%, 60%)",
  "hsl(280, 60%, 55%)",
  "hsl(0, 0%, 55%)",
  "hsl(45, 90%, 50%)",
];

const Statistics = () => {
  const { t } = useLanguage();

  const groupData = useMemo(() => {
    return (Object.keys(t.groups) as GroupType[]).map((g, i) => ({
      name: t.groupShort[g],
      fullName: t.groups[g],
      count: dictionary.filter((w) => w.group === g).length,
      fill: COLORS[i],
    }));
  }, [t]);

  const levelData = useMemo(() => {
    const levels = { quyi: 0, "o'rta": 0, yuqori: 0 };
    dictionary.forEach((w) => { levels[w.expressiveLevel]++; });
    return [
      { name: t.dictionary.levels.quyi, count: levels.quyi, fill: "hsl(0, 0%, 55%)" },
      { name: t.dictionary.levels["o'rta"], count: levels["o'rta"], fill: "hsl(35, 90%, 55%)" },
      { name: t.dictionary.levels.yuqori, count: levels.yuqori, fill: "hsl(0, 72%, 51%)" },
    ];
  }, [t]);

  const originData = useMemo(() => {
    const origins: Record<string, number> = {};
    dictionary.forEach((w) => { origins[w.origin] = (origins[w.origin] || 0) + 1; });
    return Object.entries(origins)
      .map(([name, count], i) => ({ name: t.dictionary.origins[name as keyof typeof t.dictionary.origins] ?? name, count, fill: COLORS[i % COLORS.length] }))
      .sort((a, b) => b.count - a.count);
  }, [t]);

  const posData = useMemo(() => {
    const pos: Record<string, number> = {};
    dictionary.forEach((w) => { pos[w.partOfSpeech] = (pos[w.partOfSpeech] || 0) + 1; });
    return Object.entries(pos).map(([name, count], i) => ({ name: t.dictionary.partsOfSpeech[name as keyof typeof t.dictionary.partsOfSpeech] ?? name, count, fill: COLORS[i % COLORS.length] }));
  }, [t]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="section-reveal mb-8 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{t.statistics.title}</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="surface-panel card-lift section-reveal rounded-3xl border-border/80">
          <CardHeader>
            <CardTitle className="text-lg">{t.statistics.cards.byGroup}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={groupData} layout="vertical">
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value: number) => [t.statistics.tooltipWords(value), ""]} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {groupData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="surface-panel card-lift section-reveal section-delay-1 rounded-3xl border-border/80">
          <CardHeader>
            <CardTitle className="text-lg">{t.statistics.cards.expressiveLevel}</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={levelData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, count }) => `${name}: ${count}`}>
                  {levelData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Pie>
                <Tooltip formatter={(value: number) => [t.statistics.tooltipWords(value), ""]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="surface-panel card-lift section-reveal section-delay-2 rounded-3xl border-border/80">
          <CardHeader>
            <CardTitle className="text-lg">{t.statistics.cards.origin}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={originData}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip formatter={(value: number) => [t.statistics.tooltipWords(value), ""]} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {originData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="surface-panel card-lift section-reveal section-delay-3 rounded-3xl border-border/80">
          <CardHeader>
            <CardTitle className="text-lg">{t.statistics.cards.partsOfSpeech}</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={posData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, count }) => `${name}: ${count}`}>
                  {posData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Pie>
                <Tooltip formatter={(value: number) => [t.statistics.tooltipWords(value), ""]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Statistics;
