import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { GroupType } from "@/data/dictionary";
import { useLanguage } from "@/i18n/useLanguage";

interface SearchBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  groupFilter: GroupType | "all";
  onGroupChange: (val: GroupType | "all") => void;
  levelFilter: string;
  onLevelChange: (val: string) => void;
}

const SearchBar = ({ search, onSearchChange, groupFilter, onGroupChange, levelFilter, onLevelChange }: SearchBarProps) => {
  const { t } = useLanguage();
  const groups = Object.keys(t.groups) as GroupType[];

  return (
    <div className="surface-panel section-reveal section-delay-2 flex flex-col gap-3 rounded-3xl p-3 sm:flex-row">
      <div className="group relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-transform duration-300 group-focus-within:scale-110 group-focus-within:text-primary" />
        <Input
          placeholder={t.dictionary.searchPlaceholder}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="field-polish h-12 rounded-2xl pl-10 pr-4"
        />
      </div>
      <select
        value={groupFilter}
        onChange={(e) => onGroupChange(e.target.value as GroupType | "all")}
        className="field-polish h-12 rounded-2xl px-4 text-sm font-medium"
      >
        <option value="all">{t.dictionary.allGroups}</option>
        {groups.map((g) => (
          <option key={g} value={g}>{t.groups[g]}</option>
        ))}
      </select>
      <select
        value={levelFilter}
        onChange={(e) => onLevelChange(e.target.value)}
        className="field-polish h-12 rounded-2xl px-4 text-sm font-medium"
      >
        <option value="all">{t.dictionary.allLevels}</option>
        <option value="quyi">{t.dictionary.levels.quyi}</option>
        <option value="o'rta">{t.dictionary.levels["o'rta"]}</option>
        <option value="yuqori">{t.dictionary.levels.yuqori}</option>
      </select>
    </div>
  );
};

export default SearchBar;
