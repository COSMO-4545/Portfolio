import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { fetchGitHubRepos } from "@/lib/github";

export default async function HomePage() {
  const githubData = await fetchGitHubRepos();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection githubData={githubData} />
        <SkillsSection />
      </main>
      <ContactSection />
    </div>
  );
}
