import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Timeline from "@/components/sections/Timeline";
import TechStack from "@/components/sections/TechStack";
import Research from "@/components/sections/Research";
import Experiments from "@/components/sections/Experiments";
import Contact from "@/components/sections/Contact";
import { getTimeline, getTechStack, getExperiments } from "@/lib/content";
import { getAllArticles } from "@/lib/mdx";

export default function Home() {
  const timeline = getTimeline();
  const techstack = getTechStack();
  const experiments = getExperiments();
  const articles = getAllArticles();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Timeline data={timeline} />
        <TechStack data={techstack} />
        <Research articles={articles} />
        <Experiments data={experiments} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
