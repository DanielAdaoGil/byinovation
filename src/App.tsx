import { useCallback, useState } from "react";
import { About } from "./components/About";
import { Contact, type ServiceRequest } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Navbar } from "./components/Navbar";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { Stats } from "./components/Stats";
import { Testimonials } from "./components/Testimonials";
import { WhatsAppFloat } from "./components/WhatsAppFloat";

export default function App() {
  const [serviceRequest, setServiceRequest] = useState<ServiceRequest | null>(
    null,
  );

  const handleSelectService = useCallback((service: string) => {
    setServiceRequest({ service, id: Date.now() });

    document
      .getElementById("contacto")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </a>

      <Navbar />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <Services onSelectService={handleSelectService} />
        <About />
        <Stats />
        <Process />
        <Gallery />
        <Testimonials />
        <Contact serviceRequest={serviceRequest} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
