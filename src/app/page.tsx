import About from "./about/page";
import Skills from "./components/Skills";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./contact/page";


export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />

      <Contact />
    </main>
  );
} 