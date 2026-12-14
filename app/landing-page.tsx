"use client";

import { useEffect, useState } from "react";

type LandingPageProps = {
  markup: string;
  styles: string;
  scripts: string[];
};

type CookieConsent = "unknown" | "accepted" | "rejected";

const CONSENT_COOKIE = "ceconnect_cookie_consent";

function CookieBanner({
  consent,
  onChoose,
}: {
  consent: CookieConsent;
  onChoose: (choice: "accepted" | "rejected") => void;
}) {
  if (consent === "accepted") return null;

  return (
    <aside
      aria-label="Preferências de cookies"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/15 bg-navy px-4 py-4 text-on-navy shadow-2xl sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-label text-[14px] font-semibold">
            Usamos cookies para personalizar conteúdos e melhorar sua experiência no site
          </p>
          {consent === "rejected" && (
            <p className="mt-1 text-[13px] text-on-navy-muted">
              Cookies recusados. O chat permanece bloqueado enquanto você não aceitar.
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onChoose("rejected")}
            className="rounded-full border border-dark-outline-variant px-4 py-2 font-label text-[13px] font-semibold text-on-navy-muted transition-colors hover:bg-navy-elevated"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => onChoose("accepted")}
            className="rounded-full bg-emerald-bright px-4 py-2 font-label text-[13px] font-semibold text-on-emerald-bright transition-colors hover:bg-light-surface"
          >
            Aceitar cookies
          </button>
        </div>
      </div>
    </aside>
  );
}

export default function LandingPage({ markup, styles, scripts }: LandingPageProps) {
  const [consent, setConsent] = useState<CookieConsent>("unknown");

  useEffect(() => {
    if (document.documentElement.dataset.ceconnectScriptsLoaded === "true") return;
    document.documentElement.dataset.ceconnectScriptsLoaded = "true";

    scripts.forEach((content) => {
      const script = document.createElement("script");
      script.textContent = content;
      document.body.appendChild(script);
    });
  }, [scripts]);

  useEffect(() => {
    const savedConsent = document.cookie
      .split(";")
      .map((cookie) => cookie.trim())
      .find((cookie) => cookie.startsWith(`${CONSENT_COOKIE}=`))
      ?.split("=")[1];

    if (savedConsent === "accepted" || savedConsent === "rejected") {
      setConsent(savedConsent);
    }
  }, []);

  useEffect(() => {
    const chatEnabled = consent === "accepted";
    const controls = document.querySelectorAll<HTMLInputElement | HTMLButtonElement>(
      "#ce-chat-input, #ce-chat-send, #ce-chat-signed-toggle, #ce-focus-chat-btn, .ce-quick-prompt[data-prompt]",
    );

    controls.forEach((control) => {
      control.disabled = !chatEnabled;
      control.setAttribute("aria-disabled", String(!chatEnabled));
      if (control instanceof HTMLInputElement) {
        const originalPlaceholder = control.dataset.originalPlaceholder ?? control.placeholder;
        control.dataset.originalPlaceholder = originalPlaceholder;
        control.placeholder = chatEnabled
          ? originalPlaceholder
          : "Aceite os cookies para liberar o chat.";
      }
    });

    document.getElementById("ce-chat-form")?.setAttribute("aria-disabled", String(!chatEnabled));
  }, [consent]);

  const chooseConsent = (choice: "accepted" | "rejected") => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    setConsent(choice);
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div
        className="bg-[#F3F8FF] text-light-on-surface font-body antialiased"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      <CookieBanner consent={consent} onChoose={chooseConsent} />
    </div>
  );
}
