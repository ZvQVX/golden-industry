import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";
import metalFab1 from "@/assets/metal-fab-1.png";
import architectural2 from "@/assets/architectural-2.png";
import branding1 from "@/assets/branding-1.png";
import industrial2 from "@/assets/industrial-2.png";
import woodwork2 from "@/assets/woodwork-2.png";
import security1 from "@/assets/security-1.png";
import expertise2 from "@/assets/expertise-2.png";
import woodwork5 from "@/assets/woodwork-5.png";
import cutting3 from "@/assets/cutting-3.png";
import security3 from "@/assets/security-3.png";

const DetailedServices = () => {
  const { language } = useLanguage();
  const t = translations[language].services;

  const services = [
    {
      id: "metal-fabrication",
      image: metalFab1,
      serviceKey: "metalFab" as const,
      detailKeys: ["security", "railings", "custom", "welding"] as const,
    },
    {
      id: "glass-mirror",
      image: architectural2,
      serviceKey: "glass" as const,
      detailKeys: ["tempered", "decorative", "railings", "mirrors"] as const,
    },
    {
      id: "architectural",
      image: branding1,
      serviceKey: "architectural" as const,
      detailKeys: ["partitions", "facades", "branding", "custom"] as const,
    },
    {
      id: "industrial",
      image: industrial2,
      serviceKey: "industrial" as const,
      detailKeys: ["factories", "commercial", "stainless", "security"] as const,
    },
    {
      id: "branding",
      image: woodwork2,
      serviceKey: "branding" as const,
      detailKeys: ["corporate", "exhibitions", "flags", "military"] as const,
    },
    {
      id: "coating",
      image: security1,
      serviceKey: "coating" as const,
      detailKeys: ["thermal", "powder", "decorative", "plating"] as const,
    },
    {
      id: "furniture",
      image: expertise2,
      serviceKey: "furniture" as const,
      detailKeys: ["desks", "storage", "reception", "home"] as const,
    },
    {
      id: "woodwork",
      image: woodwork5,
      serviceKey: "woodwork" as const,
      detailKeys: ["kitchens", "wardrobes", "doors", "panels"] as const,
    },
    {
      id: "cutting",
      image: cutting3,
      serviceKey: "cutting" as const,
      detailKeys: ["cnc", "laser", "plasma", "waterjet"] as const,
    },
    {
      id: "security",
      image: security3,
      serviceKey: "security" as const,
      detailKeys: ["doors", "gates", "barriers", "protection"] as const,
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 animate-fade-in ${language === 'ar' ? 'text-right' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">{t.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.description}
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => {
            const serviceData = t[service.serviceKey];
            const details = service.detailKeys.map(key => serviceData.details[key]);
            
            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-8 items-center animate-fade-in ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                } ${language === 'ar' ? 'text-right' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <img
                    src={service.image}
                    alt={serviceData.title}
                    className="w-full h-[400px] object-cover rounded-lg shadow-[var(--shadow-gold)]"
                  />
                </div>
                
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="text-3xl font-bold mb-4 bg-gradient-gold bg-clip-text text-transparent">
                    {serviceData.title}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-6 italic">
                    {serviceData.description}
                  </p>
                  
                  <div className="space-y-4">
                    {details.map((detail, detailIndex) => (
                      <Card key={detailIndex} className="border-border/50 bg-card/30 backdrop-blur">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-primary mb-2">
                            {detail.subtitle}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {detail.text}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DetailedServices;
