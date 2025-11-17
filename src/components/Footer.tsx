import { Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer className="bg-background border-t border-border/50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-gold flex items-center justify-center font-bold text-primary-foreground text-sm">
              GI
            </div>
            <span className="text-sm font-semibold bg-gradient-gold bg-clip-text text-transparent">
              GoldenIndustry
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center">
            {t.copyright}
          </p>
          
          <div className="flex gap-6 items-center">
            <a 
              href="https://www.instagram.com/goldenindustry9911/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://www.facebook.com/profile.php?id=100063885199280" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
