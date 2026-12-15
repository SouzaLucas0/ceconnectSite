import type { CSSProperties } from "react";

export function AiAgentsSection() {
  return (
    <section
      id="agentes-ia"
      className="relative overflow-hidden py-20 lg:py-28"
      style={{background: "linear-gradient(180deg, #F3F8FF 0%, #ECF4FF 20%, #E7F1FE 56%, #EEF5FF 88%, #F3F8FF 100%)"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.45]"
        style={{backgroundImage: "radial-gradient(rgba(0, 101, 145, 0.14) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "radial-gradient(ellipse 90% 80% at 50% 45%, #000 30%, transparent 92%)", WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 45%, #000 30%, transparent 92%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-[18%] right-[8%] w-[520px] h-[520px] rounded-full blur-3xl opacity-75"
        style={{background: "radial-gradient(circle, rgba(0, 101, 145, 0.12) 0%, rgba(73, 191, 143, 0.08) 50%, transparent 75%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-navy/[0.05] to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-navy/[0.08]"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-14 lg:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-tint border border-light-secondary/25 text-light-secondary"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full bg-light-secondary opacity-75"
                ></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-light-secondary"></span>
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase tracking-wider"
              >
                {"Agentes de IA"}
              </span>
            </div>
            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-navy text-balance"
            >
              {" Enquanto sua equipe foca no que importa, "}
              <span className="text-light-secondary">
                {"a IA faz o atendimento acontecer."}
              </span>
              {" "}
            </h2>
            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-light-on-surface-variant text-pretty"
            >
              {" Muito além de respostas automáticas. Os agentes de IA do CE Connect entendem conversas, identificam necessidades e conduzem atendimentos de forma inteligente, seguindo as informações e a personalidade da sua empresa. "}
            </p>
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed"
            >
              {" Eles podem resolver solicitações, qualificar clientes e direcionar cada conversa para a equipe certa. Tudo isso sem perder o contexto do atendimento. "}
            </p>
            <div className="pt-2">
              <a
                href="#simulacao"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="inline-flex items-center justify-center gap-2.5 px-gutter-lg py-3.5 rounded-full bg-navy text-on-navy font-label text-label-lg shadow-lg shadow-navy/15 hover:bg-navy-elevated transition-all duration-200 hover:-translate-y-0.5"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-emerald-bright"
                  aria-hidden="true"
                >
                  {"smart_toy"}
                </span>
                <span data-design-text-token="label-lg">
                  {"Testar um agente na prática"}
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {"arrow_downward"}
                </span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 relative" data-ai-reveal="" data-reveal-bound="1">
            <div
              className="animate-ai-aura pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-light-secondary/25 via-emerald/20 to-transparent blur-2xl"
              aria-hidden="true"
            ></div>
            <div
              id="ai-studio-bezel"
              className="relative rounded-2xl bg-white/90 backdrop-blur-md border border-light-outline-variant/80 shadow-[0_24px_60px_-15px_rgba(11,19,59,0.16)] overflow-hidden transition-transform duration-300 ease-out will-change-transform"
            >
              <div
                className="px-4 py-2.5 bg-light-surface-container-low border-b border-light-outline-variant/70 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-error/60" aria-hidden="true"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-warning/60" aria-hidden="true"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald/70" aria-hidden="true"></span>
                  <span className="ml-2 font-mono text-[11px] text-light-on-surface-variant">
                    {"CE Connect · Agentes de IA"}
                  </span>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-tint text-on-emerald-tint font-label text-[11px]"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span
                      className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75"
                    ></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald"></span>
                  </span>
                  <span>
                    {"IA ativa 24h"}
                  </span>
                </span>
              </div>
              <img
                src="/images/landing-visual-4ff151308b.png"
                alt="Tela de Agentes de IA do CEConnect com modelos prontos para Agendamento, Financeiro, Pós-venda, Recepção, Suporte e Vendas"
                className="w-full h-auto block"
               />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <h3
              data-design-text-token="headline-md"
              className="font-headline text-headline-md font-bold text-navy text-balance"
            >
              {" Inteligência que trabalha junto com sua equipe. "}
            </h3>
            <span
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-light-secondary"
            >
              <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true"></span>
              <span>
                {"Do primeiro olá ao fechamento"}
              </span>
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            <article
              data-ai-reveal=""
              className="lg:col-span-7 h-full p-6 lg:p-7 rounded-2xl bg-white/95 backdrop-blur-md border border-light-secondary/20 shadow-[0_10px_30px_-14px_rgba(11,19,59,0.08)] flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-light-secondary/50 hover:shadow-lg"
              data-reveal-bound="1"
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <div
                      className="w-10 h-10 rounded-xl bg-sky-tint text-light-secondary flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                        {"psychology"}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[11px] font-medium text-light-secondary bg-sky-tint/80 border border-light-secondary/20 px-2.5 py-0.5 rounded-full tabular-nums"
                    >
                      {"01"}
                    </span>
                  </div>
                  <span
                    className="font-label text-[11px] text-light-on-surface-variant bg-light-surface-container px-2.5 py-1 rounded-full"
                  >
                    {"Linguagem natural"}
                  </span>
                </div>
                <h4
                  data-design-text-token="title-lg"
                  className="font-headline text-title-lg font-bold text-navy text-balance"
                >
                  {" 01. Atendimento inteligente "}
                </h4>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed"
                >
                  {" Seus clientes recebem respostas naturais e contextualizadas, baseadas nas informações da sua empresa. Nada de depender apenas de menus engessados ou respostas genéricas. "}
                </p>
              </div>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-light-outline-variant/60"
              >
                <div
                  className="px-3.5 py-2.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 flex items-center gap-2.5"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-light-error shrink-0"
                    aria-hidden="true"
                  >
                    {"close"}
                  </span>
                  <span className="font-body text-[12.5px] text-light-on-surface-variant line-through">
                    {"“Digite 1 para vendas, 2 para suporte...”"}
                  </span>
                </div>
                <div
                  className="animate-ai-reply px-3.5 py-2.5 rounded-xl bg-sky-tint/60 border border-light-secondary/25 flex items-center gap-2.5"
                >
                  <span
                    className="material-symbols-outlined text-[18px] text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    {"auto_awesome"}
                  </span>
                  <span className="font-body text-[12.5px] font-medium text-navy">
                    {"“Entendi! Para seu veículo, o ideal seria...”"}
                  </span>
                </div>
              </div>
            </article>
            <article
              data-ai-reveal=""
              className="lg:col-span-5 h-full p-6 lg:p-7 rounded-2xl bg-white/95 backdrop-blur-md border border-light-secondary/20 shadow-[0_10px_30px_-14px_rgba(11,19,59,0.08)] flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-light-secondary/50 hover:shadow-lg"
              data-reveal-bound="1"
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <div
                      className="w-10 h-10 rounded-xl bg-sky-tint text-light-secondary flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                        {"filter_alt"}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[11px] font-medium text-light-secondary bg-sky-tint/80 border border-light-secondary/20 px-2.5 py-0.5 rounded-full tabular-nums"
                    >
                      {"02"}
                    </span>
                  </div>
                  <span
                    className="font-label text-[11px] text-emerald bg-emerald-tint px-2.5 py-1 rounded-full"
                  >
                    {"Lead pronto"}
                  </span>
                </div>
                <h4
                  data-design-text-token="title-lg"
                  className="font-headline text-title-lg font-bold text-navy text-balance"
                >
                  {" 02. Qualificação automática "}
                </h4>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed"
                >
                  {" A IA identifica o que o cliente procura, faz perguntas estratégicas e coleta informações importantes para que sua equipe receba oportunidades mais preparadas. "}
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant/60"
              >
                <span
                  className="animate-ai-chip-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-light-surface-container text-[11.5px] font-label text-navy"
                >
                  <span className="material-symbols-outlined text-[14px] text-emerald" aria-hidden="true">
                    {"check_circle"}
                  </span>
                  <span>
                    {"Necessidade"}
                  </span>
                </span>
                <span
                  className="animate-ai-chip-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-light-surface-container text-[11.5px] font-label text-navy"
                >
                  <span className="material-symbols-outlined text-[14px] text-emerald" aria-hidden="true">
                    {"check_circle"}
                  </span>
                  <span>
                    {"Orçamento"}
                  </span>
                </span>
                <span
                  className="animate-ai-chip-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-light-surface-container text-[11.5px] font-label text-navy"
                >
                  <span className="material-symbols-outlined text-[14px] text-emerald" aria-hidden="true">
                    {"check_circle"}
                  </span>
                  <span>
                    {"Urgência"}
                  </span>
                </span>
              </div>
            </article>
            <article
              data-ai-reveal=""
              className="lg:col-span-4 h-full p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-light-outline-variant shadow-[0_10px_28px_-14px_rgba(11,19,59,0.07)] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-light-secondary/45 hover:shadow-lg"
              data-reveal-bound="1"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-sky-tint text-light-secondary flex items-center justify-center shrink-0"
                  >
                    <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                      {"alt_route"}
                    </span>
                  </div>
                  <span
                    className="font-mono text-[11px] font-medium text-light-secondary bg-sky-tint/80 border border-light-secondary/20 px-2.5 py-0.5 rounded-full tabular-nums"
                  >
                    {"03"}
                  </span>
                </div>
                <h4
                  data-design-text-token="title-md"
                  className="font-headline text-title-md font-bold text-navy text-balance"
                >
                  {" 03. Direcionamento inteligente "}
                </h4>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed"
                >
                  {" Cada conversa pode ser encaminhada para a fila, setor ou atendente adequado, de acordo com a necessidade identificada pela IA. "}
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-light-outline-variant/60"
              >
                <span
                  className="animate-ai-route-1 px-2.5 py-0.5 rounded-full bg-sky-tint text-on-sky-tint font-label text-[11px]"
                >
                  {"Comercial"}
                </span>
                <span
                  className="animate-ai-route-2 px-2.5 py-0.5 rounded-full bg-emerald-tint text-on-emerald-tint font-label text-[11px]"
                >
                  {"Suporte"}
                </span>
                <span
                  className="animate-ai-route-3 px-2.5 py-0.5 rounded-full bg-light-surface-container text-navy font-label text-[11px]"
                >
                  {"Financeiro"}
                </span>
              </div>
            </article>
            <article
              data-ai-reveal=""
              className="lg:col-span-4 h-full p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald/20 shadow-[0_10px_28px_-14px_rgba(0,108,74,0.09)] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald/50 hover:shadow-lg"
              data-reveal-bound="1"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-emerald-tint text-emerald flex items-center justify-center shrink-0"
                  >
                    <span
                      className="animate-ai-bolt material-symbols-outlined text-[21px]"
                      aria-hidden="true"
                    >
                      {"bolt"}
                    </span>
                  </div>
                  <span
                    className="font-mono text-[11px] font-medium text-emerald bg-emerald/5 border border-emerald/20 px-2.5 py-0.5 rounded-full tabular-nums"
                  >
                    {"04"}
                  </span>
                </div>
                <h4
                  data-design-text-token="title-md"
                  className="font-headline text-title-md font-bold text-navy text-balance"
                >
                  {" 04. Automações que vão além da conversa "}
                </h4>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed"
                >
                  {" Os agentes podem executar ações, atualizar informações, movimentar oportunidades no funil e consultar sistemas externos integrados à operação. "}
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-light-outline-variant/60"
              >
                <span
                  className="animate-ai-route-1 px-2.5 py-0.5 rounded-full bg-emerald-tint text-on-emerald-tint font-label text-[11px]"
                >
                  {"Mover no funil"}
                </span>
                <span
                  className="animate-ai-route-2 px-2.5 py-0.5 rounded-full bg-light-surface-container text-navy font-label text-[11px]"
                >
                  {"Consultar APIs"}
                </span>
              </div>
            </article>
            <article
              data-ai-reveal=""
              className="lg:col-span-4 h-full p-6 rounded-2xl bg-navy text-on-navy border border-dark-outline-variant shadow-[0_18px_40px_-15px_rgba(11,19,59,0.45)] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
              data-reveal-bound="1"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-navy-elevated border border-dark-outline-variant text-emerald-bright flex items-center justify-center shrink-0"
                  >
                    <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                      {"sync_alt"}
                    </span>
                  </div>
                  <span
                    className="font-mono text-[11px] font-medium text-emerald-bright bg-emerald-bright/10 border border-emerald-bright/30 px-2.5 py-0.5 rounded-full tabular-nums"
                  >
                    {"05"}
                  </span>
                </div>
                <h4
                  data-design-text-token="title-md"
                  className="font-headline text-title-md font-bold text-on-navy text-balance"
                >
                  {" 05. Transição sem perder o contexto "}
                </h4>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-on-navy-muted text-pretty leading-relaxed"
                >
                  {" Quando a participação humana é necessária, a IA transfere o atendimento com um resumo da conversa. Assim, o cliente não precisa começar tudo de novo. "}
                </p>
              </div>
              <div
                className="animate-ai-summary px-3 py-2 rounded-xl bg-navy-elevated border border-dark-outline-variant/80 flex items-center gap-2"
              >
                <span
                  className="material-symbols-outlined text-[16px] text-emerald-bright shrink-0"
                  aria-hidden="true"
                >
                  {"summarize"}
                </span>
                <span className="font-body text-[12px] text-on-navy-muted truncate">
                  {"Resumo automático enviado ao atendente"}
                </span>
              </div>
            </article>
          </div>
        </div>
        <div
          data-ai-reveal=""
          className="relative overflow-hidden rounded-2xl bg-navy text-on-navy border border-dark-outline-variant p-7 sm:p-9 lg:p-10 shadow-xl"
          data-reveal-bound="1"
        >
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-bright/15 blur-3xl"
            aria-hidden="true"
          ></div>
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-dark-secondary/15 blur-3xl"
            aria-hidden="true"
          ></div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl flex flex-col gap-2.5">
              <h3
                data-design-text-token="headline-md"
                className="font-headline text-headline-md font-bold text-on-navy text-balance"
              >
                {" Sua equipe não precisa fazer tudo. "}
                <span className="text-emerald-bright">
                  {"Precisa fazer o que realmente importa."}
                </span>
                {" "}
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-navy-muted text-pretty leading-relaxed"
              >
                {" Deixe a inteligência artificial cuidar das etapas repetitivas e permita que seus profissionais dediquem mais tempo aos relacionamentos, negociações e oportunidades que fazem a diferença. "}
              </p>
            </div>
            <div className="shrink-0 flex flex-col items-start lg:items-end gap-3">
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-elevated border border-emerald-bright/35 font-label text-label-sm text-on-navy"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-bright" aria-hidden="true"></span>
                <span>
                  {"CE Connect. Inteligência artificial trabalhando junto com pessoas."}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
