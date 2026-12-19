import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import FeaturedWork from "@/components/projects/FeaturedWork";
import Process from "@/components/sections/Process";
import Archive from "@/components/projects/Archive";
import Experience from "@/components/sections/Experience";
import { Beyond, Stack, Teaching } from "@/components/sections/Knowledge";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Capabilities />
      <FeaturedWork />
      <Process />
      <Archive />
      <Experience />
      <Teaching />
      <Stack />
      <Beyond />
      <Contact />
    </main>
  );
}
