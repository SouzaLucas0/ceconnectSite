"use client";

import { useEffect, useState } from "react";

export function SiteHeader() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setHasScrolled(window.scrollY > 0);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 text-on-navy border-b transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
        hasScrolled
          ? "bg-navy/85 backdrop-blur-md border-dark-outline-variant/70 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.55)]"
          : "bg-navy border-dark-outline-variant"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-gutter-lg flex items-center justify-between gap-gutter-lg transition-[height,padding] duration-300 motion-reduce:transition-none ${
          hasScrolled ? "h-14 py-1" : "h-18 py-3"
        }`}
      >
        <a href="#" className="header-logo-enter inline-flex items-center gap-gutter-sm shrink-0">
          <img
            src="/logo-ceconnect.png"
            alt=""
            className={`object-cover transition-all duration-300 motion-reduce:transition-none ${
              hasScrolled ? "h-6 w-9" : "h-8 w-12"
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-headline tracking-tight text-on-navy transition-all duration-300 motion-reduce:transition-none ${
              hasScrolled ? "text-base" : "text-title-lg"
            }`}
            data-design-text-token="title-lg"
          >
            {"CEConnect"}
          </span>
        </a>
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-gutter-xl">
          <a
            href="#recursos"
            className="header-nav-enter-1 font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Recursos"}
            </span>
          </a>
          <a
            href="#automacao"
            className="header-nav-enter-2 font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Automação"}
            </span>
          </a>
          <a
            href="#gestao-monitoramento"
            className="header-nav-enter-3 font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Como funciona"}
            </span>
          </a>
          <a
            href="#planos"
            className="header-nav-enter-4 font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Planos"}
            </span>
          </a>
          <a
            href="#duvidas"
            className="header-nav-enter-5 font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Dúvidas"}
            </span>
          </a>
        </nav>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="https://crm.connectjipa.com/"
            target="_blank"
            data-component-id="button-secondary-sm"
            data-component-type="button"
            data-component-variant="secondary"
            className={`header-action-enter-1 hidden sm:inline-flex items-center justify-center rounded-full border border-dark-outline-variant text-on-navy font-label transition-all duration-300 motion-reduce:transition-none hover:bg-navy-elevated ${
              hasScrolled ? "px-3 py-1.5 text-[13px]" : "px-gutter-md py-2 text-label-lg"
            }`}
          >
            <span data-design-text-token="label-lg">
              {"Acessar o CRM"}
            </span>
          </a>
          <a
            href="https://api.whatsapp.com/send/?phone=556992712747&text=Quero+agendar+uma+demonstra%C3%A7%C3%A3o+do+CEConnect&type=phone_number&app_absent=0"
            data-component-id="button-with-icon-sm"
            data-component-type="button"
            data-component-variant="with-icon"
            target="_blank"
            className={`header-action-enter-2 cta-green-shadow-pulse inline-flex items-center justify-center rounded-full bg-emerald-bright text-on-emerald-bright font-label transition-all duration-300 motion-reduce:transition-none hover:bg-light-surface ${
              hasScrolled
                ? "gap-1 px-3 py-1.5 text-[13px]"
                : "gap-gutter-sm px-gutter-lg py-2.5 text-label-lg"
            }`}
          >
            <span
              className={`material-symbols-outlined transition-all duration-300 motion-reduce:transition-none ${
                hasScrolled ? "text-[18px]" : "text-title-md"
              }`}
              aria-hidden="true"
            >
              {"chat"}
            </span>
            <span data-design-text-token="label-lg">
              {"Falar no WhatsApp"}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
