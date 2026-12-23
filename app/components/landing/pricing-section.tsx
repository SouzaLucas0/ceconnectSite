"use client";

import { useState, type CSSProperties } from "react";

export function PricingSection() {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [includesAi, setIncludesAi] = useState<boolean | null>(null);

  return (
    <>
      <section
        id="planos"
        className="blue-dots-light relative overflow-hidden bg-[#F3F8FF] py-section-lg"
      >
      <div
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full bg-gradient-to-r from-emerald/15 via-light-secondary/15 to-emerald/15 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-navy/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#EAF2FE]/85"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-10 lg:gap-12">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-4">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy text-on-navy shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-bright animate-pulse" aria-hidden="true"></span>
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase tracking-wider"
            >
              {"Planos e investimento"}
            </span>
          </div>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-navy text-balance"
            data-reveal-bound="1"
          >
            {" Escolha o plano ideal "}
            <span className="text-emerald">
              {"para sua empresa"}
            </span>
            {" "}
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-light-on-surface-variant text-pretty"
          >
            {" Ative sua operação com implantação guiada, suporte humano no WhatsApp e valor fixo sem surpresas. "}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
          <article
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            className="lg:col-span-4 relative overflow-hidden rounded-3xl bg-white/95 backdrop-blur border border-light-outline-variant p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-7"
            data-reveal-bound="1"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-light-outline-variant via-light-secondary/40 to-light-outline-variant"
              aria-hidden="true"
            ></div>
            <div className="flex flex-col gap-5">
              <header className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-[11px] font-semibold"
                  >
                    {"INÍCIO RÁPIDO"}
                  </span>
                  <span className="font-label text-[11px] text-light-on-surface-variant">
                    {"1 WhatsApp · 3 atendentes"}
                  </span>
                </div>
                <h3
                  data-design-text-token="title-lg"
                  className="flex items-center gap-3 font-headline text-[24px] font-bold text-navy pt-1"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5E4D5] text-[#A65E2E]" aria-hidden="true">
                    <span className="material-symbols-outlined text-[23px]">military_tech</span>
                  </span>
                  <span>{"Bronze"}</span>
                </h3>
                <p className="font-body text-[13.5px] text-light-on-surface-variant leading-snug">
                  {"Para quem está começando a organizar o atendimento."}
                </p>
              </header>
              <div className="flex flex-col gap-3 pb-5 border-b border-light-outline-variant">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="font-headline text-[40px] leading-none font-bold text-navy tabular-nums"
                    data-price-essencial=""
                  >
                    {"R$ 239,60"}
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {"/mês"}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-light-surface-container overflow-hidden">
                  <div className="h-full w-1/3 rounded-full bg-light-secondary"></div>
                </div>
              </div>
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"01 número de WhatsApp"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Até 03 atendentes"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Filas e etiquetas"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Contatos e notas internas"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Dashboard de atendimentos"}
                  </span>
                </li>
              </ul>
            </div>
            <footer>
              <a
                href="https://api.whatsapp.com/send/?phone=556992712747&text=Quero+agendar+uma+demonstra%C3%A7%C3%A3o+do+plano+Bronze+do+CEConnect&type=phone_number&app_absent=0"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-light-surface text-navy border border-light-outline-variant font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors"
                target="_blank"
              >
                <span>
                  {"Contratar no WhatsApp"}
                </span>
              </a>
            </footer>
          </article>
          <div
            className="lg:col-span-4 relative isolate lg:-my-3 rounded-[26px] p-[2px] bg-gradient-to-b from-emerald-bright via-dark-secondary to-navy shadow-[0_32px_80px_-20px_rgba(11,19,59,0.5)]"
            data-reveal-bound="1"
          >
            <div
              className="pointer-events-none absolute -inset-5 z-0 rounded-[34px] bg-gradient-to-r from-[#D8DEE8]/60 via-[#9BB6F0]/55 to-[#D8DEE8]/60 blur-2xl animate-pricing-silver-glow"
              aria-hidden="true"
            ></div>
            <article
              data-component-id="card-action-featured"
              data-component-type="card"
              data-component-variant="action"
              className="relative z-10 h-full overflow-hidden rounded-[24px] bg-navy text-on-navy p-7 lg:p-8 flex flex-col justify-between gap-7"
              style={{backgroundImage: "radial-gradient(circle at 88% 12%, rgba(16, 185, 129, 0.22), transparent 48%), radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)", backgroundSize: "auto, 20px 20px"} as CSSProperties}
            >
              <div className="flex flex-col gap-5">
                <header className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-3 py-1 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-[11px] font-bold tracking-wide"
                    >
                      {"MAIS ESCOLHIDO"}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-dark-secondary font-label text-[11px] font-semibold"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-bright animate-pulse"
                        aria-hidden="true"
                      ></span>
                      <span>
                        {"Upgrade opcional com IA"}
                      </span>
                    </span>
                  </div>
                  <h3
                    data-design-text-token="title-lg"
                    className="flex items-center gap-3 font-headline text-[26px] font-bold text-on-navy pt-1"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#D8DEE8]" aria-hidden="true">
                      <span className="material-symbols-outlined text-[23px]">workspace_premium</span>
                    </span>
                    <span>{"Prata"}</span>
                  </h3>
                  <p className="font-body text-[13.5px] text-on-navy-muted leading-snug">
                    {"Para quem já está mais avançado no atendimento."}
                  </p>
                </header>
                <div className="flex flex-col gap-3 pb-5 border-b border-dark-outline-variant">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className="font-headline text-[44px] leading-none font-bold text-on-navy tabular-nums"
                        data-price-pro=""
                      >
                        {"R$ 339,40"}
                      </span>
                      <span className="font-body text-[13px] text-on-navy-muted">
                        {"/mês"}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-bright to-dark-secondary"
                    ></div>
                  </div>
                </div>
                <ul className="flex flex-col gap-3">
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"Tudo do Essencial"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"01 número de WhatsApp"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"05 atendentes"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"Transcrição de Audio"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"Upgrade adicional de IA de atendimento 24h"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"Upgrade adicional de Insights de IA no dashboard"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-[19px] text-emerald-bright shrink-0"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span className="font-body text-[14px] text-on-navy">
                      {"Upgrade adicional de Copilot no atendimento"}
                    </span>
                  </li>
                </ul>
              </div>
              <footer>
                <button
                  type="button"
                  onClick={() => setIsAiModalOpen(true)}
                  className="cta-green-shadow-pulse w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-[14.5px] font-bold shadow-lg shadow-emerald-bright/30 hover:bg-light-surface transition-colors"
                >
                  <span>
                    {"Contratar no WhatsApp"}
                  </span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {"arrow_forward"}
                  </span>
                </button>
              </footer>
            </article>
          </div>
          <article
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            className="lg:col-span-4 relative overflow-hidden rounded-3xl bg-gradient-to-b from-white to-light-surface-container-low border border-light-outline-variant p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-7"
            data-reveal-bound="1"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-tint via-navy/40 to-sky-tint"
              aria-hidden="true"
            ></div>
            <div className="flex flex-col gap-5">
              <header className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full bg-sky-tint text-on-sky-tint font-label text-[11px] font-semibold"
                  >
                    {"ESCALA PERSONALIZADA"}
                  </span>
                  <span className="font-label text-[11px] text-light-on-surface-variant">
                    {"Multi-setor · Ilimitado"}
                  </span>
                </div>
                <h3
                  data-design-text-token="title-lg"
                  className="flex items-center gap-3 font-headline text-[24px] font-bold text-navy pt-1"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF1C2] text-[#A87900]" aria-hidden="true">
                    <span className="material-symbols-outlined text-[23px]">emoji_events</span>
                  </span>
                  <span>{"Ouro"}</span>
                </h3>
                <p className="font-body text-[13.5px] text-light-on-surface-variant leading-snug">
                  {"Para operações grandes, com vários números e setores."}
                </p>
              </header>
              <div className="flex flex-col gap-3 pb-5 border-b border-light-outline-variant">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline text-[36px] leading-none font-bold text-navy">
                    {"Sob Consulta"}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full w-full rounded-full bg-gradient-to-r from-navy via-light-secondary to-emerald"
                  ></div>
                </div>
              </div>
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Tudo do Profissional"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Atendentes ilimitados"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Vários números de WhatsApp"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Gestão comercial completa"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[19px] text-emerald shrink-0"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span className="font-body text-[14px] text-light-on-surface">
                    {"Suporte prioritário dedicado"}
                  </span>
                </li>
              </ul>
            </div>
            <footer>
              <a
                href="https://api.whatsapp.com/send/?phone=556992712747&text=Quero+agendar+uma+demonstra%C3%A7%C3%A3o+do+CEConnect&type=phone_number&app_absent=0"
                target="_blank"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-navy text-on-navy font-label text-[14px] font-semibold hover:bg-navy-elevated transition-colors"
              >
                <span>
                  {"Falar com especialista"}
                </span>
              </a>
            </footer>
          </article>
        </div>
        <div
          className="rounded-3xl bg-navy text-on-navy border border-dark-outline-variant shadow-xl p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center"
          data-reveal-bound="1"
        >
          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-2xl bg-navy-elevated border border-dark-outline-variant text-emerald-bright flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {"headset_mic"}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-headline text-[16px] font-bold text-on-navy">
                  {"Suporte humano de verdade"}
                </h3>
                <span
                  className="px-2 py-0.5 rounded-full bg-emerald-bright/15 text-emerald-bright font-label text-[10.5px] font-semibold"
                >
                  {"Seg–Sex 08h–18h"}
                </span>
              </div>
              <p className="font-body text-[13px] text-on-navy-muted leading-relaxed">
                {"Implantação feita com você, treinamento da equipe e suporte real direto no WhatsApp."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 md:border-l md:border-dark-outline-variant md:pl-8">
            <div
              className="w-12 h-12 rounded-2xl bg-navy-elevated border border-dark-outline-variant text-dark-secondary flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {"verified_user"}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-headline text-[16px] font-bold text-on-navy">
                  {"Garantia incondicional de 7 dias"}
                </h3>
                <span
                  className="px-2 py-0.5 rounded-full bg-white/10 text-dark-secondary font-label text-[10.5px] font-semibold"
                >
                  {"Conforme o CDC"}
                </span>
              </div>
              <p className="font-body text-[13px] text-on-navy-muted leading-relaxed">
                {"Contratou e não gostou? Em até 7 dias você cancela sem burocracia e recebe 100% do valor de volta."}
              </p>
            </div>
          </div>
        </div>
      </div>
      </section>
      {isAiModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="prata-ai-modal-title"
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsAiModalOpen(false);
            }}
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              autoFocus
              onClick={() => setIsAiModalOpen(false)}
              aria-label="Fechar"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
            <div className="flex flex-col gap-5">
              <div className="pr-10">
                <h2 id="prata-ai-modal-title" className="font-headline text-2xl font-bold text-navy">
                  {"Personalize seu plano Prata"}
                </h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-light-on-surface-variant">
                  {"Escolha se deseja contratar os adicionais de IA. Você também pode seguir sem eles."}
                </p>
              </div>
              <fieldset className="flex flex-col gap-3">
                <legend className="sr-only">{"Opções de IA"}</legend>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-light-outline-variant p-4 transition-colors hover:bg-light-surface-container-low">
                  <input
                    type="radio"
                    name="prata-ai-option"
                    checked={includesAi === true}
                    onChange={() => setIncludesAi(true)}
                    className="mt-1 h-4 w-4 accent-emerald"
                  />
                  <span className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-navy">
                      {"Adicionar os recursos de IA"}
                    </span>
                    <span className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                      {"IA de atendimento 24h, Insights de IA no dashboard e Copilot no atendimento. Adicional de R$ 149,90; plano total: R$ 489,90/mês."}
                    </span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-light-outline-variant p-4 transition-colors hover:bg-light-surface-container-low">
                  <input
                    type="radio"
                    name="prata-ai-option"
                    checked={includesAi === false}
                    onChange={() => setIncludesAi(false)}
                    className="mt-1 h-4 w-4 accent-emerald"
                  />
                  <span className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-navy">
                      {"Seguir sem IA"}
                    </span>
                    <span className="font-body text-sm text-light-on-surface-variant">
                      {"Plano Prata por R$ 339,40/mês."}
                    </span>
                  </span>
                </label>
              </fieldset>
              <p className="font-body text-xs leading-relaxed text-light-on-surface-variant">
                {"O consumo de tokens da IA é de responsabilidade do cliente."}
              </p>
              <a
                href={
                  includesAi
                    ? "https://api.whatsapp.com/send/?phone=556992712747&text=Quero+agendar+uma+demonstra%C3%A7%C3%A3o+do+plano+Prata+do+CEConnect+com+IA&type=phone_number&app_absent=0"
                    : "https://api.whatsapp.com/send/?phone=556992712747&text=Quero+agendar+uma+demonstra%C3%A7%C3%A3o+do+plano+Prata+do+CEConnect&type=phone_number&app_absent=0"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="cta-green-shadow-pulse inline-flex w-full items-center justify-center rounded-full bg-emerald-bright px-5 py-3.5 font-label text-sm font-bold text-on-emerald-bright transition-colors hover:bg-light-surface"
              >
                {"Continuar no WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
