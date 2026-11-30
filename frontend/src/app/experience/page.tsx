import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Experience",
  alternates: { canonical: "/experience" },
  description:
    "Eddie Mich's project-led engineering record, contributions, and delivery approach.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience / Project record"
        title={
          <>
            A project-led{" "}
            <span className="text-gradient">engineering record.</span>
          </>
        }
        description="Verified project work and contributions, kept separate from employment details that were not documented in the source portfolio. Switch views to see the delivery approach."
      />
      <Experience standalone />
    </>
  );
}
