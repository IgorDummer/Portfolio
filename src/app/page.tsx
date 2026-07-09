import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Section id="about" index={1}>
          <About />
        </Section>
        <Section id="experience" index={2}>
          <Experience />
        </Section>
        <Section id="skills" index={3}>
          <Skills />
        </Section>
        <Section id="projects" index={4}>
          <Projects />
        </Section>
        <Section id="education" index={5}>
          <Education />
        </Section>
        <Section id="contact" index={6}>
          <Contact />
        </Section>
      </main>
      <Footer />
    </>
  );
}
