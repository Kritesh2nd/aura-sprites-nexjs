import HeroSection from "@/components/sections/HeroSection";
import SpiritsShowcase from "@/components/sections/SpiritsShowcase";
import StorySection from "@/components/sections/StorySection";
import TrustSection from "@/components/sections/TrustSection";
import React from "react";

const page = () => {
  return (
    <>
      <HeroSection />
      <SpiritsShowcase />
      <StorySection />
      <TrustSection />
    </>
  );
};

export default page;
