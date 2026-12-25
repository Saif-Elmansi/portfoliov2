import React from "react";
import dynamic from "next/dynamic";
import { JsonLdPerson } from "@/components/JsonLdPerson";
import { HeroSection } from "@/components/sections/HeroSection";

function SectionSkeleton({ heightClass }: { heightClass: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-[1320px] px-5 pt-20 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mb-8 space-y-3">
        <div className="h-4 w-36 animate-pulse rounded-md bg-slate-200/70" />
        <div className="h-9 w-72 animate-pulse rounded-lg bg-slate-200/80" />
      </div>
      <div
        className={`w-full animate-pulse rounded-2xl border border-[#E5E7EB] bg-white/80 ${heightClass}`}
      />
    </div>
  );
}

const ReelsSection = dynamic(
  () =>
    import("@/components/sections/ReelsSection").then(
      (mod) => mod.ReelsSection
    ),
  { loading: () => <SectionSkeleton heightClass="h-[560px]" /> }
);

const EditingSection = dynamic(
  () =>
    import("@/components/sections/EditingSection").then(
      (mod) => mod.EditingSection
    ),
  { loading: () => <SectionSkeleton heightClass="h-[440px]" /> }
);

const PhotographySection = dynamic(
  () =>
    import("@/components/sections/PhotographySection").then(
      (mod) => mod.PhotographySection
    ),
  { loading: () => <SectionSkeleton heightClass="h-[620px]" /> }
);

const ArchiveCollageSection = dynamic(
  () =>
    import("@/components/sections/ArchiveCollageSection").then(
      (mod) => mod.ArchiveCollageSection
    ),
  { loading: () => <SectionSkeleton heightClass="h-[320px]" /> }
);

const CapabilitiesSection = dynamic(
  () =>
    import("@/components/sections/CapabilitiesSection").then(
      (mod) => mod.CapabilitiesSection
    ),
  { loading: () => <SectionSkeleton heightClass="h-[420px]" /> }
);

export default function HomePage() {
  return (
    <div id="top" className="relative">
      <JsonLdPerson />
      <HeroSection />
      <ReelsSection />
      <EditingSection />
      <PhotographySection />
      <ArchiveCollageSection />
      <CapabilitiesSection />
    </div>
  );
}
