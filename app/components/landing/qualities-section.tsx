import type { CSSProperties } from "react";

export function QualitiesSection() {
  return (
    <section
      id="qualidades"
      className="relative overflow-hidden py-20 lg:py-28"
      style={{background: "linear-gradient(180deg, #F3F8FF 0%, #EAF3FF 20%, #E3EEFE 55%, #ECF4FF 86%, #E8F0FD 100%)"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.45]"
        style={{backgroundImage: "linear-gradient(to right, rgba(11, 19, 59, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 19, 59, 0.035) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse 88% 76% at 50% 56%, #000 28%, transparent 92%)", WebkitMaskImage: "radial-gradient(ellipse 88% 76% at 50% 56%, #000 28%, transparent 92%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-[55%] left-[76%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-3xl opacity-85"
        style={{background: "radial-gradient(circle, rgba(0, 108, 74, 0.16) 0%, rgba(0, 101, 145, 0.10) 48%, transparent 75%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-navy/[0.08]"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div
            className="lg:col-span-7 order-2 lg:order-1 relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 items-stretch"
          >
            <article
              data-component-id="card-solution-benefit"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-emerald/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(0,108,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(0,108,74,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald/85 via-light-secondary/40 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint/80 border border-emerald/20 text-emerald flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-emerald group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"forum"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-emerald/10 text-emerald font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"01 · Centralização"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Todos os WhatsApps em um só lugar "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Centralize seus canais de atendimento em uma única plataforma e permita que sua equipe trabalhe de forma organizada. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-emerald/10 flex flex-wrap items-center gap-1.5 text-[11px] font-label"
              >
                <span
                  className="px-2 py-0.5 rounded-md bg-light-surface text-light-on-surface-variant border border-light-outline-variant"
                >
                  {"Número oficial"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald/10 text-emerald font-semibold">
                  {"Histórico único"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-solution-benefit"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-emerald/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(0,108,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(0,108,74,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald/85 via-light-secondary/40 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint/80 border border-emerald/20 text-emerald flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-emerald group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"alt_route"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-emerald/10 text-emerald font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"02 · Distribuição"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Cada cliente com o atendimento certo "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Distribua conversas entre vendedores e setores, evitando atendimentos duplicados e confusão na equipe. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-emerald/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="inline-flex items-center gap-1.5 text-emerald font-semibold">
                  {" "}
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" aria-hidden="true"></span>
                  {" Roteamento por setor "}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald/10 text-emerald">
                  {"Zero conflito"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-solution-benefit"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-emerald/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(0,108,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(0,108,74,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald/85 via-light-secondary/40 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint/80 border border-emerald/20 text-emerald flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-emerald group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"timer"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-emerald/10 text-emerald font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"03 · Agilidade"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Controle total do tempo de espera "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Acompanhe quanto tempo os clientes aguardam, monitore respostas e identifique atendimentos parados. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-emerald/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="inline-flex items-center gap-1 text-emerald font-semibold tabular-nums">
                  {" "}
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    {"bolt"}
                  </span>
                  {" Resposta em tempo real "}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald/10 text-emerald">
                  {"SLA em dia"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-solution-benefit"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-emerald/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(0,108,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(0,108,74,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald/85 via-light-secondary/40 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint/80 border border-emerald/20 text-emerald flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-emerald group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"monitoring"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-emerald/10 text-emerald font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"04 · Visibilidade"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Gestão completa da sua equipe "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Acompanhe atendentes, produtividade, volume de conversas e indicadores de desempenho em tempo real. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-emerald/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="text-light-on-surface-variant">
                  {"Métricas ao vivo"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald/10 text-emerald font-semibold">
                  {"100% rastreado"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-solution-benefit"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-emerald/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(0,108,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(0,108,74,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald/85 via-light-secondary/40 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint/80 border border-emerald/20 text-emerald flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-emerald group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"view_kanban"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-emerald/10 text-emerald font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"05 · Funil CRM"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Nenhuma oportunidade esquecida "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Organize seus leads em um funil comercial, acompanhe negociações e programe retornos para não perder vendas. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-emerald/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="text-emerald font-semibold">
                  {"Etapas organizadas"}
                </span>
                <span
                  className="px-2 py-0.5 rounded-md bg-light-surface text-light-on-surface-variant border border-light-outline-variant"
                >
                  {"Follow-up ativo"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-solution-benefit"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-emerald/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(0,108,74,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(0,108,74,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald/85 via-light-secondary/40 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint/80 border border-emerald/20 text-emerald flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-emerald group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"smart_toy"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-emerald/10 text-emerald font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"06 · IA 24h"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Atendimento inteligente e automatizado "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Use inteligência artificial, respostas automáticas e fluxos de atendimento para reduzir tarefas repetitivas e atender 24 horas. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-emerald/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="text-light-on-surface-variant">
                  {"IA + Fluxos visuais"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald/10 text-emerald font-semibold">
                  {"24h online"}
                </span>
              </div>
            </article>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2 relative z-10 flex flex-col items-start gap-6">
            <div className="flex flex-col gap-1.5 items-start text-left">
              <div
                className="mb-1.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald/10 border border-emerald/25 text-emerald"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75"
                  ></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald"></span>
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase tracking-wider"
                >
                  {"Operação organizada"}
                </span>
              </div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-navy text-balance"
                data-reveal-bound="1"
              >
                {" Tudo organizado, rápido e "}
                <span className="text-emerald">
                  {"no controle da sua equipe."}
                </span>
                {" "}
              </h2>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                data-reveal-bound="1"
              >
                {" Transforme o atendimento em uma operação centralizada, ágil e inteligente do primeiro contato ao fechamento. "}
              </p>
            </div>
            <div
              id="solution-mascot-stage"
              className="relative -top-2 w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] mx-auto flex items-center justify-center py-2"
            >
              <div
                className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-emerald/25"
                aria-hidden="true"
              ></div>
              <div
                className="pointer-events-none absolute inset-8 rounded-full border border-light-secondary/20"
                aria-hidden="true"
              ></div>
              <div
                className="pointer-events-none absolute inset-4 z-0 rounded-full blur-3xl"
                style={{background: "radial-gradient(ellipse 68% 60% at 50% 48%, rgba(0, 101, 145, 0.16) 0%, rgba(0, 108, 74, 0.14) 48%, transparent 82%)"} as CSSProperties}
                aria-hidden="true"
              ></div>
              <img
                src="/images/ceconnect-mascote-operacao-organizada.png"
                alt="Mascote CEConnect sorrindo ao lado de um painel organizado com atendimentos, equipe e relatórios"
                className="relative -top-5 scale-90 z-10 w-full h-auto object-contain block drop-shadow-[0_22px_34px_rgba(11,19,59,0.13)]"
                data-reveal-bound="1"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
