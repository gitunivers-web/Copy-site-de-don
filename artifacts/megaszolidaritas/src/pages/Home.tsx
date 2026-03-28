import { HeroSlider } from "@/components/home/HeroSlider";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FundraisingSection } from "@/components/home/FundraisingSection";
import { CTABanner } from "@/components/home/CTABanner";
import { HowToHelpSection } from "@/components/home/HowToHelpSection";
import { AboutSection } from "@/components/home/AboutSection";
import { AdvantagesSection } from "@/components/home/AdvantagesSection";
import { DonationCTASection } from "@/components/home/DonationCTASection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TeamSection } from "@/components/home/TeamSection";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <FundraisingSection />
      <CTABanner />
      <HowToHelpSection />
      <AboutSection />
      <AdvantagesSection />
      <DonationCTASection />
      <TestimonialsSection />
      <TeamSection />
    </>
  );
}
