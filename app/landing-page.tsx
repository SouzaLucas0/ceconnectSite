"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Clarity from "@microsoft/clarity";
import { initializeLandingInteractions } from "./components/landing/initialize-landing-interactions";

type LandingPageProps = {
  children: ReactNode;
};

type CookieConsent = "unknown" | "accepted" | "rejected";

const CONSENT_COOKIE = "ceconnect_cookie_consent";
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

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
            Usamos cookies e o Microsoft Clarity para analisar a navegação com mapas de calor e gravações de sessão, ajudando a melhorar sua experiência no site.
          </p>
          {consent === "rejected" && (
            <p className="mt-1 text-[13px] text-on-navy-muted">
              Cookies recusados. O Clarity e o chat permanecem bloqueados enquanto você não aceitar.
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

export default function LandingPage({ children }: LandingPageProps) {
  const [consent, setConsent] = useState<CookieConsent>("unknown");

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
    if (consent !== "accepted") return;
    if (!CLARITY_PROJECT_ID) {
      console.error("Microsoft Clarity não iniciado: configure NEXT_PUBLIC_CLARITY_PROJECT_ID.");
      return;
    }

    Clarity.init(CLARITY_PROJECT_ID);
    Clarity.consentV2({ ad_Storage: "denied", analytics_Storage: "granted" });
  }, [consent]);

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

  useEffect(() => {
    let sending = false;
    let scrollAnimationFrame = 0;
    const history: Array<{ role: "user" | "assistant"; content: string }> = [
      { role: "assistant", content: "Olá, qual a sua dúvida em relação aos agentes de IA do CEConnect?" },
    ];

    const hasConsent = () =>
      document.cookie.split(";").some((cookie) => cookie.trim() === `${CONSENT_COOKIE}=accepted`);

    const appendMessage = (text: string, fromUser: boolean) => {
      const messages = document.getElementById("ce-chat-messages");
      if (!messages) return;

      const row = document.createElement("div");
      row.className = fromUser
        ? "self-end flex items-start gap-2 max-w-[85%]"
        : "flex items-start gap-2 max-w-[82%]";

      const bubble = document.createElement("div");
      bubble.className = fromUser
        ? "bg-[#29D6F2] text-[#0F172A] rounded-xl rounded-tr-sm px-3.5 py-2.5 shadow-sm"
        : "bg-white rounded-xl rounded-tl-sm px-3 py-2 shadow-sm border border-black/[0.04]";

      if (!fromUser) {
        const sender = document.createElement("p");
        sender.className = "text-[11px] font-semibold text-[#06B6D4] leading-tight mb-0.5";
        sender.textContent = "Seu Assistente Virtual";
        bubble.appendChild(sender);
      }

      const body = document.createElement("p");
      body.className = "text-[13.5px] leading-snug break-words whitespace-pre-line";
      body.textContent = text;
      bubble.appendChild(body);
      row.appendChild(bubble);
      messages.appendChild(row);
      messages.scrollTop = messages.scrollHeight;
      return row;
    };

    const submitMessage = async (value: string) => {
      const input = document.getElementById("ce-chat-input") as HTMLInputElement | null;
      const messages = document.getElementById("ce-chat-messages");
      const text = value.trim();
      if (!input || !messages || !text || sending || !hasConsent()) return;

      sending = true;
      input.value = "";
      appendMessage(text, true);
      history.push({ role: "user", content: text });
      const sendButton = document.getElementById("ce-chat-send") as HTMLButtonElement | null;
      if (sendButton) sendButton.disabled = true;

      const typing = document.createElement("div");
      typing.className = "flex items-start gap-2 max-w-[82%]";
      const typingText = document.createElement("p");
      typingText.className = "text-[13px] text-[#64748B] italic";
      typingText.textContent = "digitando...";
      typing.appendChild(typingText);
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ messages: history }),
        });
        const result: { reply?: unknown; error?: unknown } = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof result.error === "string" ? result.error : "Não foi possível enviar a mensagem.",
          );
        }
        if (typeof result.reply !== "string" || !result.reply.trim()) {
          throw new Error("O assistente não retornou uma resposta válida.");
        }

        history.push({ role: "assistant", content: result.reply });
        appendMessage(result.reply, false);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Não foi possível conectar ao assistente agora.";
        appendMessage(message, false);
      } finally {
        typing.remove();
        sending = false;
        const currentSendButton = document.getElementById("ce-chat-send") as HTMLButtonElement | null;
        if (currentSendButton) currentSendButton.disabled = !hasConsent();
      }
    };

    const scrollToAnchor = (top: number) => {
      if (scrollAnimationFrame) cancelAnimationFrame(scrollAnimationFrame);

      const startY = window.scrollY;
      const distance = top - startY;
      const startTime = performance.now();
      const duration = 700;

      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, startY + distance * easedProgress);

        if (progress < 1) {
          scrollAnimationFrame = requestAnimationFrame(animate);
        }
      };

      scrollAnimationFrame = requestAnimationFrame(animate);
    };

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (
        anchor &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey &&
        (!anchor.target || anchor.target === "_self") &&
        !anchor.hasAttribute("download")
      ) {
        const hash = anchor.getAttribute("href") || "";
        const target = hash === "#" ? null : document.getElementById(hash.slice(1));

        if (hash === "#" || target) {
          event.preventDefault();
          if (window.location.hash !== hash) window.history.pushState(null, "", hash);

          const targetTop = target
            ? target.getBoundingClientRect().top +
              window.scrollY -
              Number.parseFloat(window.getComputedStyle(target).scrollMarginTop || "0")
            : 0;
          scrollToAnchor(targetTop);
          return;
        }
      }

      if (event.target.closest("#ce-chat-send")) {
        const input = document.getElementById("ce-chat-input") as HTMLInputElement | null;
        if (input) void submitMessage(input.value);
        return;
      }

      const quickPrompt = event.target.closest<HTMLButtonElement>(
        ".ce-quick-prompt[data-prompt]",
      );
      if (quickPrompt?.dataset.prompt) {
        void submitMessage(quickPrompt.dataset.prompt);
        return;
      }

      if (event.target.closest("#ce-focus-chat-btn")) {
        const input = document.getElementById("ce-chat-input") as HTMLInputElement | null;
        input?.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(() => input?.focus(), 220);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement &&
        event.target.id === "ce-chat-input" &&
        event.key === "Enter" &&
        !event.shiftKey
      ) {
        event.preventDefault();
        void submitMessage(event.target.value);
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      if (scrollAnimationFrame) cancelAnimationFrame(scrollAnimationFrame);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.ceconnectScriptsLoaded === "true") return;
    document.documentElement.dataset.ceconnectScriptsLoaded = "true";
    initializeLandingInteractions();
  }, []);

  const chooseConsent = (choice: "accepted" | "rejected") => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    setConsent(choice);
  };

  return (
    <>
      {children}
      <CookieBanner consent={consent} onChoose={chooseConsent} />
    </>
  );
}
