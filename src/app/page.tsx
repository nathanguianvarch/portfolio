import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { Career } from "@/components/sections/career";
import { Contact } from "@/components/sections/contact";
import { Github } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects-section";
import { Skills } from "@/components/sections/skills";
import { getProjects } from "@/lib/github-projects";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero projectCount={projects.length} />
        <About />
        <Projects />
        <Career />
        <Skills />
        <Github />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
