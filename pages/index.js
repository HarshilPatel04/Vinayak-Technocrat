import { useEffect, useState } from "react";
import Header from '@/components/common/Header';
import Hero from '@/components/homepage/Hero';
import About from '@/components/homepage/About';
import Services from "@/components/homepage/Services";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import Footer from '@/components/common/Footer';
import KeyStats from "@/components/homepage/KeyStats";
import Testimonials from "@/components/homepage/Testimonials";
import ProjectHighlights from "@/components/homepage/ProjectHighlights";
import ContactCTA from "@/components/homepage/ContactCTA";

export default function Home() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <>
      <Header activeSection={activeSection} />
      <main className="overflow-x-hidden scroll-smooth">
        <section id="home">
          <Hero />
        </section>

        <section id="about" className="bg-white">
          <About />
        </section>

        <section id="why-us" className="bg-neutral">
          <WhyChooseUs />
        </section>

        <section id="stats" className="bg-white">
          <KeyStats />
        </section>

        <section id="services" className="bg-neutral">
          <Services />
        </section>

        <section id="testimonials" className="bg-white">
          <Testimonials />
        </section>

        <section id="projects" className="bg-neutral">
          <ProjectHighlights />
        </section>

        <section id="contact" className="bg-white">
          <ContactCTA />
        </section>

        <Footer />
      </main>
    </>
  );
}
