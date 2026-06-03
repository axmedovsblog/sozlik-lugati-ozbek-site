import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { dictionary, type GroupType, type DictionaryWord } from "@/data/dictionary";
import SearchBar from "@/components/SearchBar";
import WordCard from "@/components/WordCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/useLanguage";

const tagColors: Record<string, string> = {
  "haqr.": "bg-[hsl(var(--tag-haqr))] text-white",
  "kont.": "bg-[hsl(var(--tag-kont))] text-white",
  "yuq.": "bg-[hsl(var(--tag-yuq))] text-white",
  "o'r.": "bg-[hsl(var(--tag-or))] text-white",
  "quyi": "bg-[hsl(var(--tag-quyi))] text-white",
  "sheva": "bg-[hsl(var(--tag-sheva))] text-white",
  "shv.": "bg-[hsl(var(--tag-sheva))] text-white",
};

const formatDictionaryWord = (value: string) => value.toLocaleLowerCase("uz-UZ");

const Dictionary = () => {
  const [searchParams] = useSearchParams();
  const initialGroup = (searchParams.get("group") as GroupType) || "all";
  const initialSearch = searchParams.get("search") ?? "";
  const { t } = useLanguage();

  const [search, setSearch] = useState(initialSearch);
  const [groupFilter, setGroupFilter] = useState<GroupType | "all">(initialGroup);
  const [levelFilter, setLevelFilter] = useState("all");
  const [selectedWord, setSelectedWord] = useState<DictionaryWord | null>(null);

  useEffect(() => {
    setSearch(initialSearch);
    setGroupFilter(initialGroup);
  }, [initialGroup, initialSearch]);

  const filtered = useMemo(() => {
    return dictionary.filter((w) => {
      if (search && !w.word.toLowerCase().includes(search.toLowerCase()) && !w.definition.toLowerCase().includes(search.toLowerCase())) return false;
      if (groupFilter !== "all" && w.group !== groupFilter) return false;
      if (levelFilter !== "all" && w.expressiveLevel !== levelFilter) return false;
      return true;
    });
  }, [search, groupFilter, levelFilter]);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-10">
      <div className="section-reveal max-w-4xl">
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          {t.dictionary.title}
        </h1>
        <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t.dictionary.description}
        </p>
      </div>

      <SearchBar
        search={search}
        onSearchChange={setSearch}
        groupFilter={groupFilter}
        onGroupChange={setGroupFilter}
        levelFilter={levelFilter}
        onLevelChange={setLevelFilter}
      />

      <p className="section-reveal section-delay-3 mt-4 mb-6 text-sm text-muted-foreground">
        {t.dictionary.foundCount(filtered.length)}
      </p>

      {filtered.length > 0 ? (
        <WordGrid words={filtered} onSelect={setSelectedWord} partOfSpeechLabels={t.dictionary.partsOfSpeech} />
      ) : (
        <Card className="surface-panel section-reveal section-delay-4 rounded-3xl border-border/80">
          <CardContent className="p-8 text-center">
            <p className="text-base font-semibold text-foreground">{t.dictionary.emptyTitle}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t.dictionary.emptyDescription}</p>
          </CardContent>
        </Card>
      )}

      {selectedWord && (
        <WordCard word={selectedWord} open={!!selectedWord} onClose={() => setSelectedWord(null)} />
      )}
    </div>
  );
};

const WordGrid = ({
  words,
  onSelect,
  partOfSpeechLabels,
}: {
  words: DictionaryWord[];
  onSelect: (w: DictionaryWord) => void;
  partOfSpeechLabels: Record<string, string>;
}) => (
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {words.map((w, index) => (
      <Card
        key={`${w.id}-${w.word}`}
        className="surface-panel card-lift section-reveal cursor-pointer rounded-3xl border-border/80"
        style={{
          animationDelay: `${Math.min(index, 11) * 55}ms`,
          animationFillMode: "backwards",
        }}
        onClick={() => onSelect(w)}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-sm tracking-wide text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              {formatDictionaryWord(w.word)}
            </h3>
            <Badge variant="outline" className="text-[10px] shrink-0">{partOfSpeechLabels[w.partOfSpeech] ?? w.partOfSpeech}</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{w.definition}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            {w.tags.map((tag) => (
              <span key={tag} className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${tagColors[tag] || "bg-muted text-muted-foreground"}`}>
                {tag}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

export default Dictionary;
