import React from "react";
import { JsonLdPerson } from "@/components/JsonLdPerson";
import { HeroSection } from "@/components/sections/HeroSection";
import { ReelsSection } from "@/components/sections/ReelsSection";
import { EditingSection } from "@/components/sections/EditingSection";
import { PhotographySection } from "@/components/sections/PhotographySection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";

export default function HomePage() {
  return (
    <div id="top" className="relative">
      <JsonLdPerson />
      <HeroSection />
      <ReelsSection />
      <EditingSection />
      <PhotographySection />
      <CapabilitiesSection />
    </div>
  );
}
