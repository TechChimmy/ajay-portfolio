import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import SkillsSection from "@/sections/Skills";
import AchievementsSection from "@/sections/Achievements";
import ContactSection from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </>
  );
}
