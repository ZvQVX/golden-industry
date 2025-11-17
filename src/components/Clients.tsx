import { Card, CardContent } from "@/components/ui/card";
import { Building2, Factory, ShoppingBag, Home } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";

const Clients = () => {
  const { language } = useLanguage();
  const t = translations[language].clients;

  const clientCategories = [
    {
      icon: Building2,
      title: t.government,
      clients: [
        "Jordanian House of Representatives",
        "Jordanian Senate",
        "The Royal Hashemite Court",
        "Greater Amman Municipality",
        "Curriculum Directorate",
        "SOFEX (Special Operations Forces Exhibition & Conference)"
      ]
    },
    {
      icon: Factory,
      title: t.corporate,
      clients: [
        "Dar Al-Hikma Pharmaceuticals",
        "PepsiCo Jordan Factory",
        "Tobacco Factory - Al Qastal"
      ]
    },
    {
      icon: ShoppingBag,
      title: t.commercial,
      clients: [
        "Grand Hyatt Amman Hotel",
        "Crowne Plaza Amman Hotel",
        "Landmark Amman Hotel",
        "InterContinental Amman Hotel",
        "Abdali Mall",
        "Taj Mall",
        "Pavilion Mall",
        "Mecca Mall",
        "KFC",
        "Donut Factory"
      ]
    },
    {
      icon: Home,
      title: t.education,
      clients: [
        "Applied Science Private University (ASU)",
        "The University of Jordan",
        "Islamic University",
        "Infinity Schools",
        "The American Schools",
        "Housing & Urban Development Corporation (HUDC)",
        "Housing Bank"
      ]
    }
  ];

  return (
    <section id="clients" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 animate-fade-in ${language === 'ar' ? 'text-right' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">{t.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {clientCategories.map((category, index) => (
            <Card
              key={index}
              className="border-border/50 bg-gradient-dark hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-gold)] animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className={`p-8 ${language === 'ar' ? 'text-right' : ''}`}>
                <div className={`flex items-center gap-4 mb-6 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <div className="p-4 rounded-lg bg-primary/10">
                    <category.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.clients.map((client, clientIndex) => (
                    <li
                      key={clientIndex}
                      className={`flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors ${language === 'ar' ? 'flex-row-reverse' : ''}`}
                    >
                      <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
