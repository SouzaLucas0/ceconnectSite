import LandingPage from "./landing-page";
import {
  AiAgentsSection,
  AutomationSection,
  DemoCtaSection,
  FaqSection,
  HeroSection,
  MonitoringSection,
  PricingSection,
  QualitiesSection,
  ResourcesSection,
  SimulationSection,
  TestimonialsSection,
} from "./components/landing";
import { SiteFooter } from "./components/landing/site-footer";
import { SiteHeader } from "./components/landing/site-header";

export default function Home() {
  return (
    <LandingPage>
      <div className="min-h-[1024px] flex flex-col bg-[#F3F8FF] text-light-on-surface font-body antialiased">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <ResourcesSection />
          <QualitiesSection />
          <DemoCtaSection />
          <AiAgentsSection />
          <SimulationSection />
          <AutomationSection />
          <MonitoringSection />
          <TestimonialsSection />
          <PricingSection />
          <FaqSection />
        </main>
        <SiteFooter />
      </div>
    </LandingPage>
  );
}
