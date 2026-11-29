import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCta } from "@/components/sections/ContactCta";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { LabPreview } from "@/components/sections/LabPreview";
import { SkillsPreview } from "@/components/sections/SkillsPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SkillsPreview />
      <FeaturedProjects />
      <LabPreview />
      <ContactCta />
    </>
  );
}
