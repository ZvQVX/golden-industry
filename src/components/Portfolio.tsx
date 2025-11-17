import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/translations/translations";
import metalFab1 from "@/assets/metal-fab-1.png";
import metalFab2 from "@/assets/metal-fab-2.png";
import metalFab3 from "@/assets/metal-fab-3.png";
import metalFab4 from "@/assets/metal-fab-4.png";
import glass1 from "@/assets/glass-1.png";
import glass2 from "@/assets/glass-2.png";
import glass3 from "@/assets/glass-3.png";
import glass4 from "@/assets/glass-4.png";
import architectural1 from "@/assets/architectural-1.png";
import architectural2 from "@/assets/architectural-2.png";
import aboutImage from "@/assets/about-image.png";
import heroImage from "@/assets/hero-metalwork.png";
import industrial1 from "@/assets/industrial-1.png";
import industrial2 from "@/assets/industrial-2.png";
import branding1 from "@/assets/branding-1.png";
import branding2 from "@/assets/branding-2.png";
import coating1 from "@/assets/coating-1.png";
import coating2 from "@/assets/coating-2.png";
import coating3 from "@/assets/coating-3.png";
import furniture1 from "@/assets/furniture-1.png";
import furniture2 from "@/assets/furniture-2.png";
import furniture3 from "@/assets/furniture-3.png";
import woodwork1 from "@/assets/woodwork-1.png";
import woodwork2 from "@/assets/woodwork-2.png";
import woodwork3 from "@/assets/woodwork-3.png";
import woodwork4 from "@/assets/woodwork-4.png";
import woodwork5 from "@/assets/woodwork-5.png";
import woodwork6 from "@/assets/woodwork-6.png";
import cutting1 from "@/assets/cutting-1.png";
import cutting2 from "@/assets/cutting-2.png";
import cutting3 from "@/assets/cutting-3.png";
import cutting4 from "@/assets/cutting-4.png";
import cutting5 from "@/assets/cutting-5.png";
import cutting6 from "@/assets/cutting-6.png";
import security1 from "@/assets/security-1.png";
import security2 from "@/assets/security-2.png";
import security3 from "@/assets/security-3.png";
import security4 from "@/assets/security-4.png";
import security5 from "@/assets/security-5.png";
import security6 from "@/assets/security-6.png";
import expertise1 from "@/assets/expertise-1.png";
import expertise2 from "@/assets/expertise-2.png";
import expertise3 from "@/assets/expertise-3.png";

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { language } = useLanguage();
  const t = translations[language].portfolio;

  const portfolioCategories = [
    {
      id: "all",
      name: t.categories.all,
      images: [
        metalFab1, glass1, architectural1, industrial1, branding1, coating1,
        furniture1, woodwork1, cutting1, security1, expertise1, expertise2
      ]
    },
    {
      id: "metal",
      name: t.categories.metalFab,
      images: [metalFab1, metalFab2, metalFab3, metalFab4, expertise1]
    },
    {
      id: "glass",
      name: t.categories.glass,
      images: [architectural2, architectural1, aboutImage, glass4, heroImage, woodwork1, coating2, metalFab3]
    },
    {
      id: "architectural",
      name: t.categories.architectural,
      images: [branding1, branding2, coating1]
    },
    {
      id: "industrial",
      name: t.categories.industrial,
      images: [industrial2, furniture2, woodwork1, metalFab4]
    },
    {
      id: "furniture",
      name: t.categories.furniture,
      images: [expertise2, expertise3, glass3, furniture3]
    },
    {
      id: "branding",
      name: t.categories.branding,
      images: [woodwork2, cutting2, cutting1]
    },
    {
      id: "coating",
      name: t.categories.coating,
      images: [security1, security2, expertise1, coating3]
    },
    {
      id: "woodwork",
      name: t.categories.woodwork,
      images: [woodwork5, woodwork4, woodwork6, woodwork3]
    },
    {
      id: "cutting",
      name: t.categories.cutting,
      images: [cutting3, cutting4, cutting5, cutting6]
    },
    {
      id: "security",
      name: t.categories.security,
      images: [security3, security4, security5, security6]
    }
  ];

  const currentImages = portfolioCategories.find(
    cat => cat.id === selectedCategory
  )?.images || [];

  return (
    <section id="portfolio" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 animate-fade-in ${language === 'ar' ? 'text-right' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">{t.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedCategory}>
          <TabsList className="w-full flex flex-wrap justify-center gap-2 h-auto bg-card/50 backdrop-blur p-4 mb-12">
            {portfolioCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-gradient-gold data-[state=active]:text-primary-foreground"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {portfolioCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.images.map((image, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-lg aspect-square animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <img
                      src={image}
                      alt={`${category.name} project ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 watermarked-image"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="text-foreground">
                        <h4 className="font-semibold text-lg mb-1 bg-gradient-gold bg-clip-text text-transparent">
                          {category.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">{t.project} {index + 1}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Portfolio;
