"use client";

import { useEffect } from "react";

type LandingPageProps = {
  markup: string;
  styles: string;
  scripts: string[];
};

export default function LandingPage({ markup, styles, scripts }: LandingPageProps) {
  useEffect(() => {
    if (document.documentElement.dataset.ceconnectScriptsLoaded === "true") return;
    document.documentElement.dataset.ceconnectScriptsLoaded = "true";

    scripts.forEach((content) => {
      const script = document.createElement("script");
      script.textContent = content;
      document.body.appendChild(script);
    });
  }, [scripts]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div
        className="bg-[#F3F8FF] text-light-on-surface font-body antialiased"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </>
  );
}
