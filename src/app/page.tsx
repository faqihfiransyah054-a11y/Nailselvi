"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VirtualNailStudio from "@/components/VirtualNailStudio";
import LookbookSection from "@/components/LookbookSection";
import ServiceEstimatorSection, {
  EstimatorSummary,
} from "@/components/ServiceEstimatorSection";
import TestimonialsHygieneSection from "@/components/TestimonialsHygieneSection";
import BookingModal from "@/components/BookingModal";
import Footer from "@/components/Footer";
import { NAIL_COLORS } from "@/data/studioData";
import { CustomNailDesign, LookbookItem } from "@/types/studio";

export default function HomePage() {
  const [customDesign, setCustomDesign] = useState<CustomNailDesign>({
    color: NAIL_COLORS[0],
    shape: "Almond",
    accent: "Chrome / Pearl",
    fingerColors: [null, null, null, null, null],
    fingerAccents: [null, null, null, null, null],
  });

  const [estimatorSummary, setEstimatorSummary] =
    useState<EstimatorSummary | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const scrollToVirtualStudio = () => {
    const el = document.getElementById("virtual-studio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSaveAndBookFromStudio = (design: CustomNailDesign) => {
    setCustomDesign(design);
    setIsBookingOpen(true);
  };

  const handleTryLookInStudio = (item: LookbookItem) => {
    const matchedColor =
      NAIL_COLORS.find(
        (c) => c.hex.toLowerCase() === item.presetColorHex.toLowerCase()
      ) ?? NAIL_COLORS[0];

    setCustomDesign({
      color: matchedColor,
      shape: item.presetShape,
      accent: item.presetAccent,
      fingerColors: [null, null, null, null, null],
      fingerAccents: [null, null, null, null, null],
    });

    scrollToVirtualStudio();
  };

  const handleBookWithEstimate = (summary: EstimatorSummary) => {
    setEstimatorSummary(summary);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#4A4240]">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      <main>
        <HeroSection
          onScrollToStudio={scrollToVirtualStudio}
          onOpenBooking={() => setIsBookingOpen(true)}
        />

        <VirtualNailStudio
          design={customDesign}
          onChangeDesign={setCustomDesign}
          onSaveAndBook={handleSaveAndBookFromStudio}
        />

        <LookbookSection onTryLookInStudio={handleTryLookInStudio} />

        <ServiceEstimatorSection
          onBookWithEstimate={handleBookWithEstimate}
        />

        <TestimonialsHygieneSection />
      </main>

      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        customDesign={customDesign}
        estimatorSummary={estimatorSummary}
      />
    </div>
  );
}
