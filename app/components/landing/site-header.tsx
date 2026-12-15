import type { CSSProperties } from "react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-navy text-on-navy border-b border-dark-outline-variant">
      <div
        className="max-w-7xl mx-auto px-gutter-lg h-18 py-3 flex items-center justify-between gap-gutter-lg"
      >
        <a href="#" className="inline-flex items-center gap-gutter-sm shrink-0">
          <img src="/logo-ceconnect.png" alt="" className="h-8 w-12 object-cover" aria-hidden="true" />
          <span
            className="font-headline text-title-lg tracking-tight text-on-navy"
            data-design-text-token="title-lg"
          >
            {"CEConnect"}
          </span>
        </a>
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-gutter-xl">
          <a
            href="#recursos"
            className="font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Recursos"}
            </span>
          </a>
          <a
            href="#automacao"
            className="font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Automação"}
            </span>
          </a>
          <a
            href="#gestao-monitoramento"
            className="font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Como funciona"}
            </span>
          </a>
          <a
            href="#planos"
            className="font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
          >
            <span data-design-text-token="label-lg">
              {"Planos"}
            </span>
          </a>
          <a
            href="#duvidas"
            className="font-label text-label-lg text-on-navy-muted hover:text-on-navy transition-colors duration-state-change"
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
            className="hidden sm:inline-flex items-center justify-center px-gutter-md py-2 rounded-full border border-dark-outline-variant text-on-navy font-label text-label-lg transition-colors duration-state-change hover:bg-navy-elevated"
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
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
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
