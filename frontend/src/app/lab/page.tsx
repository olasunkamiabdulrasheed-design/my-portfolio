import type { Metadata } from "next";
import { Lab } from "@/components/sections/Lab";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Engineering Lab",
  alternates: { canonical: "/lab" },
  description:
    "Eddie Mich's engineering lab: an interactive terminal and architecture explorer built over the portfolio's local content layer.",
};

export default function LabPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering lab / Interactive demonstrations"
        title={
          <>
            Look under the{" "}
            <span className="text-gradient">interface.</span>
          </>
        }
        description="Two small interfaces for exploring the content layer: a command shell and a project stack map. Both are frontend-only and read local data — no backend operations are simulated."
      />
      <Lab />
    </>
  );
}
