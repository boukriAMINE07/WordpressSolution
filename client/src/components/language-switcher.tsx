import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" data-testid="button-language-switcher">
          <Globe className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => setLanguage("FR")}
          className={language === "FR" ? "bg-primary/10" : ""}
          data-testid="lang-fr"
        >
          <span className={language === "FR" ? "font-semibold" : ""}>Français (FR)</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setLanguage("ENG")}
          className={language === "ENG" ? "bg-primary/10" : ""}
          data-testid="lang-eng"
        >
          <span className={language === "ENG" ? "font-semibold" : ""}>English (ENG)</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setLanguage("AR")}
          className={language === "AR" ? "bg-primary/10" : ""}
          data-testid="lang-ar"
        >
          <span className={language === "AR" ? "font-semibold" : ""}>العربية (AR)</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
