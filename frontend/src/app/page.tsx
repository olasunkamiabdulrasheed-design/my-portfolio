import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCta } from "@/components/sections/ContactCta";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { LabPreview } from "@/components/sections/LabPreview";
import { SkillsPreview } from "@/components/sections/SkillsPreview";
import { getProjects } from "@/lib/content";

export const revalidate = 60;

export default async function HomePage() {
  const projects = await getProjects();
  return (
    <>
      <Hero />
      <AboutPreview />
      <SkillsPreview />
      <FeaturedProjects projects={projects} />
      <LabPreview />
      <ContactCta />
    </>
  );
}
