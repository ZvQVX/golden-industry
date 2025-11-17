import { Button } from "@/components/ui/button";
import { ArrowRight, Instagram, Facebook } from "lucide-react";
import heroImage from "@/assets/Untitled design (44).png";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language].hero;
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Premium metalwork and glass architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className={`max-w-4xl animate-fade-in ${language === 'ar' ? 'text-right' : ''}`}>
          <div className="mb-6 inline-block">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              {t.tagline}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              {t.title}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            {t.description}
          </p>
          
          <div className={`flex flex-wrap gap-4 items-center ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <a href="#portfolio">
              <Button variant="hero" size="lg" className="group">
                {t.exploreWork}
                <ArrowRight className={`${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" size="lg">
                {t.contactUs}
              </Button>
            </a>
            <div className={`flex gap-4 ${language === 'ar' ? 'mr-4' : 'ml-4'}`}>
              <a 
                href="https://www.instagram.com/goldenindustry9911/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-[var(--shadow-gold)]"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6 text-primary-foreground" />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=100063885199280" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center hover:scale-110 transition-transform shadow-lg hover:shadow-[var(--shadow-gold)]"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6 text-primary-foreground" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full p-1">
          <div className="w-1.5 h-3 bg-primary rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
