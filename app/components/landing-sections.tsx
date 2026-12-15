import type { CSSProperties, ReactNode } from "react";

export type LandingElement = {
  id?: string;
  className?: string;
  style?: CSSProperties;
  content: string;
};

export type LandingSections = {
  hero: LandingElement;
  resources: LandingElement;
  qualities: LandingElement;
  demoCta: LandingElement;
  aiAgents: LandingElement;
  simulation: LandingElement;
  automation: LandingElement;
  monitoring: LandingElement;
  testimonials: LandingElement;
  pricing: LandingElement;
  faq: LandingElement;
};

function StaticSection({ element }: { element: LandingElement }) {
  return (
    <section
      id={element.id}
      className={element.className}
      style={element.style}
      dangerouslySetInnerHTML={{ __html: element.content }}
    />
  );
}

export function SiteHeader({ element }: { element: LandingElement }) {
  return (
    <header
      id={element.id}
      className={element.className}
      style={element.style}
      dangerouslySetInnerHTML={{ __html: element.content }}
    />
  );
}

export function SiteMain({
  element,
  children,
}: {
  element: LandingElement;
  children: ReactNode;
}) {
  return (
    <main id={element.id} className={element.className} style={element.style}>
      {children}
    </main>
  );
}

export function HeroSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function ResourcesSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function QualitiesSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function DemoCtaSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function AiAgentsSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function SimulationSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function AutomationSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function MonitoringSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function TestimonialsSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function PricingSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function FaqSection({ element }: { element: LandingElement }) {
  return <StaticSection element={element} />;
}

export function SiteFooter({ element }: { element: LandingElement }) {
  return (
    <footer
      id={element.id}
      className={element.className}
      style={element.style}
      dangerouslySetInnerHTML={{ __html: element.content }}
    />
  );
}
