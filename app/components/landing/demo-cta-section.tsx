import type { CSSProperties } from "react";

export function DemoCtaSection() {
  return (
    <section
      id="cta-demo"
      className="relative overflow-hidden bg-navy text-on-navy py-14 lg:py-20"
      style={{backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px)", backgroundSize: "24px 24px"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[480px] h-[300px] rounded-full bg-emerald/20 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-1/2 right-1/6 -translate-y-1/2 w-[420px] h-[280px] rounded-full bg-dark-secondary/15 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg">
        <div
          className="rounded-3xl p-[1.5px] bg-gradient-to-r from-emerald-bright/50 via-dark-secondary/40 to-emerald-bright/20 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.55)]"
          data-reveal-bound="1"
        >
          <div
            className="rounded-[23px] bg-[#0B1233]/95 backdrop-blur p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl flex flex-col items-start gap-4">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-bright/15 border border-emerald-bright/30 text-emerald-bright"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-bright animate-pulse" aria-hidden="true"></span>
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider">
                  {"Demonstração ao vivo · Gratuita"}
                </span>
              </div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-on-navy text-balance"
              >
                {" Chega de perder vendas "}
                <span className="text-emerald-bright">
                  {"por demora no WhatsApp."}
                </span>
                {" "}
              </h2>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-navy-muted text-pretty"
              >
                {" Agende uma apresentação rápida de 15 minutos com um especialista e veja o CEConnect rodando na prática na sua operação. "}
              </p>
              <div
                className="flex flex-wrap items-center gap-2.5 pt-1 text-[12px] font-label text-on-navy-muted"
              >
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-dark-outline-variant"
                >
                  {" "}
                  <span
                    className="material-symbols-outlined text-[15px] text-emerald-bright"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  {" Sem compromisso "}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-dark-outline-variant"
                >
                  {" "}
                  <span
                    className="material-symbols-outlined text-[15px] text-emerald-bright"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  {" Implantação guiada "}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-dark-outline-variant"
                >
                  {" "}
                  <span
                    className="material-symbols-outlined text-[15px] text-emerald-bright"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  {" API Oficial WhatsApp "}
                </span>
              </div>
            </div>
            <div
              className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3"
            >
              <a
                href="https://wa.me/556992712747?text=Quero%20agendar%20uma%20demonstra%C3%A7%C3%A3o%20do%20CEConnect"
                target="_blank"
                rel="noopener noreferrer"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-[14.5px] font-bold shadow-lg shadow-emerald-bright/25 hover:bg-light-surface transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                  {"chat"}
                </span>
                <span>
                  {"Agendar demonstração"}
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {"arrow_forward"}
                </span>
              </a>
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-dark-outline-variant text-on-navy font-label text-[13.5px] font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <span>
                  {"Ver planos e preços"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
