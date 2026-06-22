import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Timeline } from "@/components/timeline";
import { Observations } from "@/components/observations";
import { Projects } from "@/components/projects";
import { Proof } from "@/components/proof";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <div id="about">
        <About />
      </div>

      <Timeline />

      <div id="observations">
        <Observations />
      </div>

      <div id="projects">
        <Projects />
      </div>

      <Proof />

      <div id="contact">
        <Contact />
      </div>

      <Footer />
      <ScrollToTop />
    </main>
  );
}
