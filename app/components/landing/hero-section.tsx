import type { CSSProperties } from "react";

export function HeroSection() {
  return (
    <section className="blue-dots-dark relative overflow-hidden bg-navy text-on-navy py-section-sm md:py-section-lg">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-dark-surface-container-high/35 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-light-surface-container-low/10"
        aria-hidden="true"
      ></div>
      <div
        className="relative z-10 max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <div
            className="hero-enter-1 inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-navy-elevated border border-dark-outline-variant"
          >
            <span
              data-component-id="badge-dot"
              data-component-type="badge"
              data-component-variant="dot"
              role="status"
              aria-label="Plataforma ativa"
              className="inline-block w-2 h-2 rounded-full bg-emerald-bright"
            ></span>
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-emerald-bright">
              {"Tecnologia que aproxima"}
            </span>
          </div>
          <h1
            data-design-text-token="display-lg"
            className="hero-enter-2 font-display text-display-lg-mobile md:text-display-lg text-on-navy text-balance"
          >
            {" Todo o WhatsApp da sua empresa em "}
            <span className="text-emerald-bright">
              {"uma só tela."}
            </span>
            {" "}
          </h1>
          <p
            data-design-text-token="body-lg"
            className="hero-enter-3 font-body text-body-lg text-on-navy-muted text-pretty max-w-prose"
          >
            {" O CEConnect reúne sua equipe no mesmo número, distribui as conversas por filas e usa IA para responder na hora — 24 horas por dia, de forma 100% automática ou híbrida. "}
          </p>
          <div className="hero-enter-4 flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="https://api.whatsapp.com/send/?phone=556992712747&text=Quero+agendar+uma+demonstra%C3%A7%C3%A3o+do+CEConnect&type=phone_number&app_absent=0"
              data-component-id="button-with-icon"
              data-component-type="button"
              data-component-variant="with-icon"
              target="_blank"
              className="cta-green-shadow-pulse inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {"chat"}
              </span>
              <span data-design-text-token="label-lg">
                {"Quero uma demonstração"}
              </span>
            </a>
            <a
              href="#planos"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded-full border border-dark-outline-variant text-on-navy font-label text-label-lg transition-colors duration-state-change hover:bg-navy-elevated"
            >
              <span data-design-text-token="label-lg">
                {"Ver planos"}
              </span>
            </a>
          </div>
          <div
            className="hero-enter-5 flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm pt-gutter-sm text-on-navy-muted"
          >
            <div className="inline-flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-title-md text-emerald-bright"
                aria-hidden="true"
              >
                {"verified"}
              </span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"API oficial do WhatsApp (WABA)"}
              </span>
            </div>
            <div className="inline-flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-title-md text-emerald-bright"
                aria-hidden="true"
              >
                {"smart_toy"}
              </span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"Atendimento 24h com IA"}
              </span>
            </div>
            <div className="inline-flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-title-md text-emerald-bright"
                aria-hidden="true"
              >
                {"support_agent"}
              </span>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"Suporte em português"}
              </span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 flex items-center justify-center py-gutter-lg">
          <div
            id="hero-mascot-stage"
            className="group relative w-full max-w-md aspect-square flex items-center justify-center"
          >
            <div className="hero-aura-enter pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                className="hero-parallax-layer pointer-events-none absolute -inset-2"
                data-parallax-depth="26"
                style={{translate: "0px"} as CSSProperties}
              >
                <div
                  className="animate-smoke-a w-full h-full rounded-full bg-gradient-to-tr from-emerald-bright/30 via-dark-secondary/25 to-transparent blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                ></div>
              </div>
              <div
                className="hero-parallax-layer pointer-events-none absolute inset-4"
                data-parallax-depth="-22"
                style={{translate: "0px"} as CSSProperties}
              >
                <div
                  className="animate-smoke-b w-full h-full rounded-full bg-gradient-to-bl from-dark-secondary/35 via-emerald/25 to-transparent blur-3xl transition-all duration-500 group-hover:scale-115"
                ></div>
              </div>
              <div
                className="hero-parallax-layer pointer-events-none absolute inset-10"
                data-parallax-depth="16"
                style={{translate: "0px"} as CSSProperties}
              >
                <div
                  className="animate-smoke-c w-full h-full rounded-full bg-gradient-to-t from-emerald-bright/25 via-dark-secondary/30 to-transparent blur-2xl transition-all duration-500 group-hover:scale-110"
                ></div>
              </div>
              <div
                className="animate-ripple-a absolute inset-12 rounded-full border border-emerald-bright/40"
              ></div>
              <div
                className="animate-ripple-b absolute inset-12 rounded-full border border-dark-secondary/40"
              ></div>
              <span
                className="animate-spark-1 absolute bottom-16 left-16 w-2 h-2 rounded-full bg-emerald-bright blur-[1px]"
              ></span>
              <span
                className="animate-spark-2 absolute bottom-20 right-16 w-2.5 h-2.5 rounded-full bg-dark-secondary blur-[1px]"
              ></span>
              <span
                className="animate-spark-3 absolute top-1/2 left-12 w-1.5 h-1.5 rounded-full bg-emerald-bright"
              ></span>
              <span
                className="animate-spark-4 absolute top-1/3 right-14 w-2 h-2 rounded-full bg-dark-secondary"
              ></span>
            </div>
            <div
              aria-hidden="true"
              className="animate-orbit pointer-events-none absolute inset-2 rounded-full border border-dashed border-dark-secondary/35 transition-colors duration-300 group-hover:border-dark-secondary/70"
            ></div>
            <div
              aria-hidden="true"
              className="animate-orbit-reverse pointer-events-none absolute inset-10 rounded-full border border-emerald-bright/30 transition-colors duration-300 group-hover:border-emerald-bright/70"
            ></div>
            <div
              className="hero-parallax-layer relative z-10"
              data-parallax-depth="10"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="hero-mascot-enter">
                <img
                  src="/images/ceconnect-mascote-hero.png"
                  alt="Mascote oficial do CEConnect com headset e notebook"
                  className="animate-mascot w-72 sm:w-80 h-auto object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-105"
                 />
              </div>
            </div>
            <div
              className="hero-parallax-layer absolute top-4 left-4 sm:left-6 z-20"
              data-parallax-depth="22"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="pill-enter-1">
                <div
                  className="animate-icon-a inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-navy-elevated border border-dark-outline-variant shadow-lg transition-all duration-300 group-hover:border-emerald-bright/60 group-hover:shadow-xl hover:scale-110"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-emerald-bright"
                    aria-hidden="true"
                  >
                    {"chat"}
                  </span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-navy">
                    {"WhatsApp"}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="hero-parallax-layer absolute top-10 right-2 sm:right-4 z-20"
              data-parallax-depth="-20"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="pill-enter-2">
                <div
                  className="animate-icon-b inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-navy-elevated border border-dark-outline-variant shadow-lg transition-all duration-300 group-hover:border-dark-secondary/70 group-hover:shadow-xl hover:scale-110"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-dark-secondary"
                    aria-hidden="true"
                  >
                    {"smart_toy"}
                  </span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-navy">
                    {"IA 24h"}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="hero-parallax-layer absolute top-1/2 -left-1 sm:left-0 -translate-y-1/2 z-20"
              data-parallax-depth="26"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="pill-enter-3">
                <div
                  className="animate-icon-c inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-navy-elevated border border-dark-outline-variant shadow-lg transition-all duration-300 group-hover:border-emerald-bright/60 group-hover:shadow-xl hover:scale-110"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-emerald-bright"
                    aria-hidden="true"
                  >
                    {"alt_route"}
                  </span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-navy">
                    {"Filas"}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="hero-parallax-layer absolute top-1/2 -right-1 sm:right-0 -translate-y-1/2 z-20"
              data-parallax-depth="-24"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="pill-enter-4">
                <div
                  className="animate-icon-d inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-navy-elevated border border-dark-outline-variant shadow-lg transition-all duration-300 group-hover:border-dark-secondary/70 group-hover:shadow-xl hover:scale-110"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-dark-secondary"
                    aria-hidden="true"
                  >
                    {"view_kanban"}
                  </span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-navy">
                    {"Kanban"}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="hero-parallax-layer absolute bottom-6 left-6 sm:left-8 z-20"
              data-parallax-depth="-18"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="pill-enter-5">
                <div
                  className="animate-icon-b inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-navy-elevated border border-dark-outline-variant shadow-lg transition-all duration-300 group-hover:border-emerald-bright/60 group-hover:shadow-xl hover:scale-110"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-emerald-bright"
                    aria-hidden="true"
                  >
                    {"bolt"}
                  </span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-navy">
                    {"Fluxos"}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="hero-parallax-layer absolute bottom-4 right-6 sm:right-8 z-20"
              data-parallax-depth="20"
              style={{translate: "0px"} as CSSProperties}
            >
              <div className="pill-enter-6">
                <div
                  className="animate-icon-a inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-navy-elevated border border-dark-outline-variant shadow-lg transition-all duration-300 group-hover:border-dark-secondary/70 group-hover:shadow-xl hover:scale-110"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-dark-secondary"
                    aria-hidden="true"
                  >
                    {"monitoring"}
                  </span>
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-navy">
                    {"Métricas"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-enter-dash relative z-10 max-w-6xl mx-auto px-gutter-lg pt-section-sm">
        <div className="rounded-xl overflow-hidden border border-dark-outline-variant shadow-2xl">
          <img
            src="/images/landing-visual-b4d0a1afda.png"
            alt="Painel de controle do CEConnect com menu lateral, atendimento e dashboard"
            className="w-full h-auto block"
           />
        </div>
      </div>
    </section>
  );
}
