import type { CSSProperties } from "react";

export function ResourcesSection() {
  return (
    <section
      id="recursos"
      className="relative overflow-hidden py-20 lg:py-28"
      style={{background: "linear-gradient(180deg, #F3F8FF 0%, #ECF4FF 20%, #E7F1FE 55%, #EEF5FF 86%, #F3F8FF 100%)"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.55]"
        style={{backgroundImage: "linear-gradient(to right, rgba(0, 101, 145, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 101, 145, 0.05) 1px, transparent 1px)", backgroundSize: "44px 44px", maskImage: "radial-gradient(ellipse 88% 76% at 50% 54%, #000 30%, transparent 92%)", WebkitMaskImage: "radial-gradient(ellipse 88% 76% at 50% 54%, #000 30%, transparent 92%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-[55%] left-[24%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-3xl opacity-80"
        style={{background: "radial-gradient(circle, rgba(0, 101, 145, 0.14) 0%, rgba(41, 214, 242, 0.06) 48%, transparent 75%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 relative z-10 flex flex-col items-start gap-6">
            <div className="flex flex-col gap-1.5 items-start text-left">
              <div
                className="mb-1.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-error/10 border border-light-error/20 text-light-error"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-light-error opacity-75"
                  ></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-light-error"></span>
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase tracking-wider"
                >
                  {"Onde as vendas escapam"}
                </span>
              </div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-navy text-balance"
                data-reveal-bound="1"
              >
                {" Seu cliente "}
                <span className="text-light-error">
                  {"não precisa esperar"}
                </span>
                {" para ser atendido. "}
              </h2>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                data-reveal-bound="1"
              >
                {" Quando o WhatsApp cresce sem organização, a equipe se sobrecarrega e as vendas escapam. Veja os problemas que o CEConnect resolve logo no primeiro dia: "}
              </p>
            </div>
            <div
              id="pain-mascot-stage"
              className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] mx-auto flex items-center justify-center py-2"
            >
              <div
                className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-light-error/20"
                aria-hidden="true"
              ></div>
              <div
                className="pointer-events-none absolute inset-8 rounded-full border border-light-error/15"
                aria-hidden="true"
              ></div>
              <div
                className="animate-stress-aura pointer-events-none absolute inset-5 z-0 rounded-full bg-light-error/15 blur-3xl"
                aria-hidden="true"
              ></div>
              <img
                src="/images/rob-ceconnect-smartphones.png"
                alt="Mascote CEConnect confuso cercado por vários celulares com mensagens acumuladas no WhatsApp"
                className="relative z-10 w-full h-auto object-contain block drop-shadow-[0_20px_35px_rgba(11,19,59,0.12)]"
                data-reveal-bound="1"
               />
            </div>
          </div>
          <div
            className="lg:col-span-7 relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 items-stretch"
          >
            <article
              data-component-id="card-diagnostic-pain"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-light-error/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(186,26,26,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-light-error/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(186,26,26,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-light-error/80 via-light-error/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-light-error/10 border border-light-error/20 text-light-error flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-light-error group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"smartphone"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-light-error/10 text-light-error font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"01 · Dispersão"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Vários WhatsApps, nenhuma organização "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Cada vendedor com seu número, conversas espalhadas e clientes sem histórico centralizado. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-light-error/10 flex flex-wrap items-center gap-1.5 text-[11px] font-label"
              >
                <span
                  className="px-2 py-0.5 rounded-md bg-light-surface text-light-on-surface-variant border border-light-outline-variant"
                >
                  {"Chip 01"}
                </span>
                <span
                  className="px-2 py-0.5 rounded-md bg-light-surface text-light-on-surface-variant border border-light-outline-variant"
                >
                  {"Chip 02"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-light-error/10 text-light-error font-semibold">
                  {"Sem histórico"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-diagnostic-pain"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-light-error/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(186,26,26,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-light-error/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(186,26,26,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-light-error/80 via-light-error/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-light-error/10 border border-light-error/20 text-light-error flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-light-error group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"group_off"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-light-error/10 text-light-error font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"02 · Conflito"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Dois vendedores atendendo o mesmo cliente "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Sem controle de distribuição, sua equipe pode responder a mesma pessoa simultaneamente. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-light-error/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="inline-flex items-center gap-1.5 text-light-error font-semibold">
                  {" "}
                  <span className="w-1.5 h-1.5 rounded-full bg-light-error animate-pulse" aria-hidden="true"></span>
                  {" 2 respostas simultâneas "}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-light-error/10 text-light-error">
                  {"Ruído no cliente"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-diagnostic-pain"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-light-error/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(186,26,26,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-light-error/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(186,26,26,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-light-error/80 via-light-error/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-light-error/10 border border-light-error/20 text-light-error flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-light-error group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"hourglass_disabled"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-light-error/10 text-light-error font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"03 · Fila oculta"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Clientes esperando sem ninguém perceber "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Você não sabe quem está esperando, há quanto tempo está esperando ou quais conversas foram esquecidas. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-light-error/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="inline-flex items-center gap-1 text-light-error font-semibold tabular-nums">
                  {" "}
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    {"schedule"}
                  </span>
                  {" +42 min sem retorno "}
                </span>
                <span
                  className="px-2 py-0.5 rounded-md bg-light-surface text-light-on-surface-variant border border-light-outline-variant"
                >
                  {"Não lida"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-diagnostic-pain"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-light-error/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(186,26,26,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-light-error/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(186,26,26,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-light-error/80 via-light-error/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-light-error/10 border border-light-error/20 text-light-error flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-light-error group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"visibility_off"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-light-error/10 text-light-error font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"04 · Ponto cego"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Falta de controle sobre a equipe "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Você não consegue acompanhar os atendimentos, medir a produtividade ou identificar gargalos. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-light-error/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="text-light-on-surface-variant">
                  {"Indicadores em tempo real"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-light-error/10 text-light-error font-semibold">
                  {"Sem visibilidade"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-diagnostic-pain"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-light-error/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(186,26,26,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-light-error/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(186,26,26,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-light-error/80 via-light-error/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-light-error/10 border border-light-error/20 text-light-error flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-light-error group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"trending_down"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-light-error/10 text-light-error font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"05 · Perda de receita"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Oportunidades de venda perdidas "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Leads ficam sem retorno, negociações são esquecidas e clientes acabam procurando a concorrência. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-light-error/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="text-light-error font-semibold">
                  {"Orçamento parado"}
                </span>
                <span
                  className="px-2 py-0.5 rounded-md bg-light-surface text-light-on-surface-variant border border-light-outline-variant"
                >
                  {"Lead esfriou"}
                </span>
              </div>
            </article>
            <article
              data-component-id="card-diagnostic-pain"
              data-component-type="card"
              data-component-variant="elevated"
              className="group relative h-full p-5 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-light-error/15 shadow-[0_4px_14px_rgba(11,19,59,0.04),0_14px_30px_-14px_rgba(186,26,26,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-light-error/45 hover:shadow-[0_20px_38px_-12px_rgba(11,19,59,0.12),0_8px_18px_-4px_rgba(186,26,26,0.14)] flex flex-col justify-between gap-4 overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-light-error/80 via-light-error/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-light-error/10 border border-light-error/20 text-light-error flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-light-error group-hover:text-white group-hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {"repeat"}
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-light-error/10 text-light-error font-label text-[10.5px] font-semibold tracking-wider uppercase"
                  >
                    {"06 · Retrabalho"}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3
                    data-design-text-token="title-md"
                    className="font-headline text-[17px] font-bold text-navy text-balance leading-snug"
                  >
                    {" Sua equipe perde tempo com tarefas repetitivas "}
                  </h3>
                  <p
                    data-design-text-token="body-md"
                    className="font-body text-[13.5px] text-light-on-surface-variant text-pretty leading-relaxed"
                  >
                    {" Respostas iguais todos os dias, processos manuais e atendimento limitado ao horário comercial. "}
                  </p>
                </div>
              </div>
              <div
                className="pt-3 border-t border-light-error/10 flex items-center justify-between gap-2 text-[11px] font-label"
              >
                <span className="text-light-on-surface-variant">
                  {"Após as 18h"}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-light-error/10 text-light-error font-semibold">
                  {"Sem automação"}
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
