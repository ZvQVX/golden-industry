import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Mail } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const contactInfo = [
    {
      icon: Phone,
      label: t.phone,
      value: "+962 79 54 800 24",
      href: "tel:+962795480024",
    },
    {
      icon: Mail,
      label: t.email,
      value: "ahmaddooma9911@gmail.com",
      href: "mailto:ahmaddooma9911@gmail.com",
    },
    {
      icon: MapPin,
      label: t.location,
      value: "Amman-Jordan-AL Muqabalen",
      href: "https://maps.app.goo.gl/8UfXx1yKaGECtH12A",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-dark relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 animate-fade-in ${language === 'ar' ? 'text-right' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">{t.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-2 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {contactInfo.map((info, index) => (
            <Card 
              key={index}
              className="border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-gold)] group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary group-hover:bg-gradient-gold group-hover:text-primary-foreground transition-all duration-300 mb-4">
                  <info.icon className="w-6 h-6" />
                </div>
                <div className="text-sm text-muted-foreground mb-1">
                  {info.label}
                </div>
                <a 
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground font-semibold hover:text-primary transition-colors"
                >
                  {info.value}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Contact;
