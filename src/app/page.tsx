import HeroSection from "@/components/section/hero-section";
import AboutSection from "@/components/section/about-section";
import EducationSection from "@/components/section/education-section";
import SkillsSection from "@/components/section/skills-section";
import ProjectsSection from "@/components/section/projects-section";
import AchievementsSection from "@/components/section/achievements-section";
import ContactSection from "@/components/section/contact-section";

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 px-4 pt-8 pb-36 sm:pb-28">
      <section id="hero">
        <HeroSection />
      </section>

      <div className="mx-auto w-full max-w-2xl flex flex-col gap-14">
        <section id="about">
          <AboutSection />
        </section>

        <section id="education">
          <EducationSection />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <section id="projects">
          <ProjectsSection />
        </section>

        <section id="achievements">
          <AchievementsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </div>
    </main>
  );
}
