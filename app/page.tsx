import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import FloatingSocials from "@/components/FloatingSocials";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Background />
      <Navbar />
      <FloatingSocials />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
