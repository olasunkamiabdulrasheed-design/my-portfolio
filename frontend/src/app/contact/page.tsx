import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description:
    "Contact Eddie Mich about a full-stack role, product build, or project inquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Project inquiries"
        title={
          <>
            Let&apos;s build something{" "}
            <span className="text-gradient">that earns its place.</span>
          </>
        }
        description="Email, phone, WhatsApp, or the inquiry form. Phase 1 prepares a complete email draft; no message is stored on a backend."
      />
      <Contact standalone />
    </>
  );
}
