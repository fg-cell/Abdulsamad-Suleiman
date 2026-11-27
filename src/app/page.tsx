import { getSiteContent } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { FocusMarquee } from "@/components/home/FocusMarquee";
import { AboutSection } from "@/components/home/AboutSection";
import { ExpertiseSection } from "@/components/home/ExpertiseSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { VenturesSection } from "@/components/home/VenturesSection";
import { BeyondSection } from "@/components/home/BeyondSection";
import { LearningSection } from "@/components/home/LearningSection";
import { ContactSection } from "@/components/home/ContactSection";

export const revalidate = 60;

export default async function HomePage() {
  const content = await getSiteContent();
  const marqueeItems = [
    ...content.skills.map((category) => category.name),
    "Research",
    "Entrepreneurship",
    "Design",
    "Learning in public",
  ];

  return (
    <>
      <Hero profile={content.profile} />
      <FocusMarquee items={marqueeItems} />
      <AboutSection about={content.about} />
      <ExpertiseSection categories={content.skills} />
      <ProjectsSection projects={content.projects} />
      <ExperienceSection
        education={content.education}
        experience={content.experience}
      />
      <ResearchSection entries={content.research} />
      <VenturesSection ventures={content.ventures} />
      <BeyondSection beyond={content.beyond} profile={content.profile} />
      <LearningSection learning={content.learning} />
      <ContactSection contact={content.contact} profile={content.profile} />
    </>
  );
}