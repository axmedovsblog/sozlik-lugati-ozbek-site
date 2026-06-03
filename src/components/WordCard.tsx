import { type DictionaryWord } from "@/data/dictionary";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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

const expressiveLevelLabels: Record<string, string> = {
  quyi: "Quyi daraja",
  "o'rta": "O'rta daraja",
  yuqori: "Yuqori daraja",
};

interface WordCardProps {
  word: DictionaryWord;
  open: boolean;
  onClose: () => void;
}

const WordCard = ({ word, open, onClose }: WordCardProps) => {
  const { t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl tracking-wide text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
            {formatDictionaryWord(word.word)}
          </DialogTitle>
          <DialogDescription className="sr-only">{formatDictionaryWord(word.word)} {t.dictionary.dialogDefinitionSuffix}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-1.5 mt-2">
          <Badge variant="outline" className="text-xs">{t.dictionary.partsOfSpeech[word.partOfSpeech] ?? word.partOfSpeech}</Badge>
          {word.tags.map((tag) => (
            <Badge key={tag} className={`text-xs border-0 ${tagColors[tag] || "bg-muted text-muted-foreground"}`}>
              {tag}
            </Badge>
          ))}
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">{t.dictionary.fields.definition}</p>
            <p className="text-sm leading-relaxed">{word.definition}</p>
          </div>

          {word.examples.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">{t.dictionary.fields.examples}</p>
              {word.examples.map((ex, i) => (
                <p key={i} className="text-sm italic text-muted-foreground leading-relaxed">
                  {ex}
                </p>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2 border-t">
            <div>
              <p className="text-xs text-muted-foreground">{t.dictionary.fields.expressiveLevel}</p>
              <p className="text-sm font-medium">{t.dictionary.levelDescriptions[word.expressiveLevel] ?? expressiveLevelLabels[word.expressiveLevel]}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.dictionary.fields.origin}</p>
              <p className="text-sm font-medium">{t.dictionary.origins[word.origin] ?? word.origin}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WordCard;
