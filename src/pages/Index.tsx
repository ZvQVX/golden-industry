import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import EnhancedAbout from "@/components/EnhancedAbout";
import DetailedServices from "@/components/DetailedServices";
import Portfolio from "@/components/Portfolio";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="about">
          <EnhancedAbout />
        </div>
        <div id="services">
          <DetailedServices />
        </div>
        <div id="portfolio">
          <Portfolio />
        </div>
        <div id="clients">
          <Clients />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
