import { getPortfolioData } from "@/lib/portfolio";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export const revalidate = 60;

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      <AnimatedBackground />
      <Navbar name={data.hero.name} />
      <main>
        <Hero hero={data.hero} contact={data.contact} />
        <About about={data.about} />
        <Projects projects={data.projects} />
        <Experience experience={data.experience} />
        <Skills skills={data.skills} />
        <Contact contact={data.contact} />
      </main>
      <Footer name={data.hero.name} />
    </>
  );
}
