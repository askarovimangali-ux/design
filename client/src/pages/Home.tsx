import { LayoutContainer } from "@/components/layout-container";
import {
  HeroSection,
  BenefitsSection,
  WorkSection,
  ServicesSection,
  StepsSection,
  ContactSection,
} from "@/components/sections";

export default function Home() {
  return (
    <LayoutContainer>
      <div className="pt-20">
        <HeroSection />
        <BenefitsSection />
        <WorkSection />
        <ServicesSection />
        <StepsSection />
        <ContactSection />
      </div>
    </LayoutContainer>
  );
}
