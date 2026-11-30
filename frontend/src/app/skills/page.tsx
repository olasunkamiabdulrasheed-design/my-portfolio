import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Skills",
  alternates: { canonical: "/skills" },
  description:
    "Eddie Mich's technical profile: frontend, mobile, backend, databases, and developer tools.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills / Technical profile"
        title={
          <>
            Tools I use to{" "}
            <span className="text-gradient">make it real.</span>
          </>
        }
        description="A focused working profile across frontend, mobile, backend, databases, and tooling. Technologies are listed by category, without proficiency scores or claims that every project uses every tool."
      />
      <Skills full standalone />
    </>
  );
}
