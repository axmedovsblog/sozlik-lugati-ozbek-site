import { Globe } from "lucide-react";
import { languageOptions } from "@/i18n/translations";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
}

const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className={cn("flex items-center gap-2 rounded-full border border-border/80 bg-background/75 px-3 py-2 shadow-[0_16px_34px_-26px_hsl(var(--foreground)/0.18)] backdrop-blur-sm", className)}>
      <Globe className="h-4 w-4 shrink-0 text-muted-foreground" />
      <select
        aria-label={t.header.languageLabel}
        value={language}
        onChange={(event) => setLanguage(event.target.value as typeof language)}
        className="field-polish min-w-[8.5rem] flex-1 rounded-xl px-3 py-2 text-sm font-medium outline-none"
      >
        {languageOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default LanguageSwitcher;
