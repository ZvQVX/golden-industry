import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Zap, Wrench, Flame, Shield } from "lucide-react";
import aboutImage from "@/assets/glass-1.png";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";

const EnhancedAbout = () => {
  const { language } = useLanguage();
  const t = translations[language].about;

  const stats = [
    {
      icon: Award,
      value: "50+",
      label: t.stats.experience,
      description: t.stats.experienceDesc
    },
    {
      icon: Users,
      value: "1000+",
      label: t.stats.projects,
      description: t.stats.projectsDesc
    },
    {
      icon: Zap,
      value: "100%",
      label: t.stats.clients,
      description: t.stats.clientsDesc
    },
  ];

  const expertise = [
    {
      icon: Wrench,
      title: t.expertise.precision.title,
      description: t.expertise.precision.description
    },
    {
      icon: Shield,
      title: t.expertise.quality.title,
      description: t.expertise.quality.description
    },
    {
      icon: Flame,
      title: t.expertise.innovation.title,
      description: t.expertise.innovation.description
    }
  ];
  return (
    <section id="about" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        {/* Main About Section */}
        <div className={`grid lg:grid-cols-2 gap-12 items-center mb-24 ${language === 'ar' ? 'text-right' : ''}`}>
          <div className="animate-slide-in-right">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
              {t.title}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-gold bg-clip-text text-transparent">
                {t.subtitle}
              </span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
              <p>{t.description}</p>
            </div>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
            <img
              src={aboutImage}
              alt="Golden Industry craftsmanship"
              className="w-full h-[600px] object-cover rounded-lg shadow-[var(--shadow-gold)] watermarked-image"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-gold)] group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary group-hover:bg-gradient-gold group-hover:text-primary-foreground transition-all duration-300 mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="font-semibold text-foreground mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Expertise Cards */}
        <div className={`text-center mb-12 ${language === 'ar' ? 'text-right' : ''}`}>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">{t.expertise.title}</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {expertise.map((item, index) => (
            <Card
              key={index}
              className="border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-gold)] group animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-gradient-gold group-hover:text-primary-foreground transition-all duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Legacy Quote */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <div className="bg-card/30 backdrop-blur border border-primary/20 p-8 rounded-lg">
            <p className="text-xl md:text-2xl text-foreground font-light italic leading-relaxed">
              "{t.quote}"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedAbout;
