import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Writing from "@/components/sections/Writing";
import Education from "@/components/sections/Education";
import Programmes from "@/components/sections/Programmes";
import Volunteering from "@/components/sections/Volunteering";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

/**
 * The whole site is one page. Section order is set here — reorder these lines
 * to reorder the page. Each section pulls its content from src/content/site.ts.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Writing />
        <Education />
        <Programmes />
        <Volunteering />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
