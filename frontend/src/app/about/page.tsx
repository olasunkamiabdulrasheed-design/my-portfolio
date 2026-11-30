import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Eddie Mich is a full-stack developer working across React, Next.js, Django, Python, and Tailwind CSS.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About / Engineering background"
        title={
          <>
            Interface craft, application logic,{" "}
            <span className="text-gradient">clear product thinking.</span>
          </>
        }
        description="A full-stack developer focused on building useful, well-structured web applications. This page covers the background, working principles, and the engineering mindset behind the work."
      />
      <About />
    </>
  );
}
