import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

const Index = () => (
  <div id="top">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-background focus:px-4 focus:py-2"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Achievements />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
