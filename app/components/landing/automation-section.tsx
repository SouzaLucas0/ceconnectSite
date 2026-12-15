import type { CSSProperties } from "react";

export function AutomationSection() {
  return (
    <section
      id="automacao"
      className="relative overflow-hidden bg-[#EEF5FF] text-light-on-surface py-section-lg"
      style={{backgroundImage: "radial-gradient(rgba(19, 29, 82, 0.14) 1px, transparent 1px)", backgroundSize: "22px 22px"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute top-[14%] left-[8%] w-[440px] h-[440px] rounded-full bg-light-secondary/10 blur-[100px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute bottom-[12%] right-[8%] w-[520px] h-[520px] rounded-full bg-emerald/10 blur-[110px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-navy/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-light-surface-container-low/85"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col items-start gap-3">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-secondary/10 border border-light-secondary/25 text-light-secondary shadow-sm"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  {"account_tree"}
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase tracking-wider"
                >
                  {"Chatbots e automação"}
                </span>
              </div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-navy text-balance"
                data-reveal-bound="1"
              >
                {" Robôs que atendem, qualificam e "}
                <span className="text-emerald">
                  {"passam a vez na hora certa."}
                </span>
                {" "}
              </h2>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant text-pretty"
              >
                {" Construa jornadas visuais no WhatsApp combinando regras de negócio, modelos de IA e transbordo humano sem perder o histórico. "}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                className="rounded-xl bg-white/90 backdrop-blur-sm border border-light-outline-variant p-3.5 hover:border-light-secondary/50 transition-colors duration-200 flex items-start gap-3 shadow-sm"
              >
                <div
                  className="w-8 h-8 rounded-lg bg-light-secondary/10 border border-light-secondary/20 text-light-secondary flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    {"drag_indicator"}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline text-[13.5px] font-bold text-navy leading-snug">
                    {"Fluxos arrastáveis"}
                  </h3>
                  <p className="font-body text-[12px] text-light-on-surface-variant leading-snug mt-0.5">
                    {"Horário comercial, boas-vindas e qualificação de leads em blocos."}
                  </p>
                </div>
              </div>
              <div
                className="rounded-xl bg-white/90 backdrop-blur-sm border border-light-outline-variant p-3.5 hover:border-emerald/50 transition-colors duration-200 flex items-start gap-3 shadow-sm"
              >
                <div
                  className="w-8 h-8 rounded-lg bg-emerald/10 border border-emerald/25 text-emerald flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    {"psychology"}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline text-[13.5px] font-bold text-navy leading-snug">
                    {"IA com contexto"}
                  </h3>
                  <p className="font-body text-[12px] text-light-on-surface-variant leading-snug mt-0.5">
                    {"Conectado a GPT, Claude ou Gemini para respostas naturais."}
                  </p>
                </div>
              </div>
              <div
                className="rounded-xl bg-white/90 backdrop-blur-sm border border-light-outline-variant p-3.5 hover:border-light-secondary/50 transition-colors duration-200 flex items-start gap-3 shadow-sm"
              >
                <div
                  className="w-8 h-8 rounded-lg bg-light-secondary/10 border border-light-secondary/20 text-light-secondary flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    {"swap_horiz"}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline text-[13.5px] font-bold text-navy leading-snug">
                    {"Transbordo inteligente"}
                  </h3>
                  <p className="font-body text-[12px] text-light-on-surface-variant leading-snug mt-0.5">
                    {"Passa para a pessoa certa sem perder o histórico da conversa."}
                  </p>
                </div>
              </div>
              <div
                className="rounded-xl bg-white/90 backdrop-blur-sm border border-light-outline-variant p-3.5 hover:border-emerald/50 transition-colors duration-200 flex items-start gap-3 shadow-sm"
              >
                <div
                  className="w-8 h-8 rounded-lg bg-emerald/10 border border-emerald/25 text-emerald flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    {"bolt"}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline text-[13.5px] font-bold text-navy leading-snug">
                    {"Gatilhos automáticos"}
                  </h3>
                  <p className="font-body text-[12px] text-light-on-surface-variant leading-snug mt-0.5">
                    {"Ative por palavra-chave, horário, etiqueta ou status."}
                  </p>
                </div>
              </div>
              <div
                className="sm:col-span-2 rounded-xl bg-white/90 backdrop-blur-sm border border-light-outline-variant p-3.5 hover:border-light-secondary/50 transition-colors duration-200 flex items-start gap-3 shadow-sm"
              >
                <div
                  className="w-8 h-8 rounded-lg bg-light-secondary/10 border border-light-secondary/20 text-light-secondary flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    {"visibility"}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline text-[13.5px] font-bold text-navy leading-snug">
                    {"Controle ao vivo"}
                  </h3>
                  <p className="font-body text-[12px] text-light-on-surface-variant leading-snug mt-0.5">
                    {"Acompanhe as conversas do robô em tempo real e assuma o atendimento quando quiser."}
                  </p>
                </div>
              </div>
            </div>
            <div
              className="rounded-xl bg-white/90 backdrop-blur-sm border border-light-outline-variant px-3.5 py-2.5 flex flex-wrap items-center gap-1.5 shadow-sm"
            >
              <span
                data-design-text-token="label-sm"
                className="font-label text-[11px] uppercase tracking-wider text-light-secondary mr-1"
              >
                {"Integra com:"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"OpenAI GPT"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Claude"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Gemini"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"DeepSeek"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Groq"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"n8n"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Typebot"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Dify"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Flowise"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Dialogflow"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"Webhooks"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full bg-navy text-on-navy font-mono text-[11px]"
                data-design-text-token="mono-sm"
              >
                {"API REST"}
              </span>
            </div>
          </div>
          <div
            data-component-id="tabs-with-icon"
            data-component-type="tabs"
            data-component-variant="with-icon"
            className="lg:col-span-6 relative w-full max-w-[565px] mx-auto"
          >
            <div
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#22D3EE]/25 via-emerald-bright/20 to-navy/15 blur-2xl opacity-75"
              aria-hidden="true"
            ></div>
            <div
              className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-[#22D3EE]/60 via-emerald-bright/40 to-white/15 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.7)]"
              data-reveal-bound="1"
            >
              <div className="rounded-[15px] bg-[#0B112D]/95 p-2 flex flex-col gap-2">
                <div
                  role="tabpanel"
                  id="panel-fluxos"
                  aria-labelledby="tab-fluxos"
                  tabIndex={0}
                  data-tab-panel="automacao"
                  className="rounded-xl bg-[#070A10] border border-dark-outline-variant overflow-hidden shadow-2xl"
                >
                  <div
                    className="px-2.5 py-2 bg-[#0B0F17] border-b border-[#1E293B] flex flex-wrap items-center gap-1.5"
                  >
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#22D3EE] text-[#070A10] font-label text-[10px] font-semibold"
                    >
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                        {"add"}
                      </span>
                      <span>
                        {"Passo"}
                      </span>
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F59E0B]/10 border border-[#B45309] text-[#F59E0B] font-label text-[10px]"
                    >
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                        {"schedule"}
                      </span>
                      <span>
                        {"Tabela de horários"}
                      </span>
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0284C7]/10 border border-[#0284C7] text-[#38BDF8] font-label text-[10px]"
                    >
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                        {"calendar_today"}
                      </span>
                      <span>
                        {"Agendar"}
                      </span>
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#22D3EE] text-[#070A10] font-label text-[10px] font-semibold"
                    >
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                        {"widgets"}
                      </span>
                      <span>
                        {"Blocos"}
                      </span>
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111827] border border-[#334155] text-[#E2E8F0] font-label text-[10px]"
                    >
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                        {"dashboard"}
                      </span>
                      <span>
                        {"Auto Layout"}
                      </span>
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111827] border border-[#334155] text-[#E2E8F0] font-label text-[10px]"
                    >
                      <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                        {"download"}
                      </span>
                      <span>
                        {"JSON"}
                      </span>
                    </span>
                  </div>
                  <div
                    className="relative w-full overflow-x-auto bg-[#070A10]"
                    style={{backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)", backgroundSize: "16px 16px"} as CSSProperties}
                  >
                    <div className="relative w-[540px] h-[394px] mx-auto overflow-hidden">
                      <div
                        className="relative w-[960px] h-[700px] origin-top-left"
                        style={{transform: "scale(0.5625)"} as CSSProperties}
                      >
                        <svg
                          className="pointer-events-none absolute inset-0 w-full h-full z-0"
                          viewBox="0 0 960 700"
                          aria-hidden="true"
                        >
                          <defs>
                            <filter id="flow-pulse-glow" x="-50%" y="-50%" width="200%" height="200%">
                              <feGaussianBlur stdDeviation={2.5} result="blur"></feGaussianBlur>
                              <feMerge>
                                <feMergeNode in="blur"></feMergeNode>
                                <feMergeNode in="SourceGraphic"></feMergeNode>
                              </feMerge>
                            </filter>
                          </defs>
                          <path
                            id="flow-path-start-menu"
                            className="flow-line-animated"
                            d="M 385 68 H 425 V 252 H 105 V 432 H 140"
                            stroke="#22D3EE"
                            strokeWidth="2"
                            strokeDasharray="6 6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <path
                            id="flow-path-menu-duvidas"
                            className="flow-line-animated"
                            d="M 385 452 H 470 V 306 H 555"
                            stroke="#22D3EE"
                            strokeWidth="2"
                            strokeDasharray="6 6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <path
                            id="flow-path-menu-suporte"
                            className="flow-line-animated"
                            d="M 385 490 H 470 V 546 H 555"
                            stroke="#22D3EE"
                            strokeWidth="2"
                            strokeDasharray="6 6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <circle r="3.5" fill="#A5F3FC" filter="url(#flow-pulse-glow)">
                            <animateMotion dur="2.6s" repeatCount="indefinite" rotate="auto">
                              <mpath href="#flow-path-start-menu"></mpath>
                            </animateMotion>
                          </circle>
                          <circle r="3.5" fill="#A5F3FC" filter="url(#flow-pulse-glow)">
                            <animateMotion dur="2.1s" begin="0.5s" repeatCount="indefinite" rotate="auto">
                              <mpath href="#flow-path-menu-duvidas"></mpath>
                            </animateMotion>
                          </circle>
                          <circle r="3.5" fill="#A5F3FC" filter="url(#flow-pulse-glow)">
                            <animateMotion dur="2.1s" begin="1.1s" repeatCount="indefinite" rotate="auto">
                              <mpath href="#flow-path-menu-suporte"></mpath>
                            </animateMotion>
                          </circle>
                        </svg>
                        <div
                          className="absolute left-[140px] top-[32px] w-[245px] z-10 rounded-2xl border-2 border-[#10B981] bg-[#0B231E]/95 p-4 shadow-[0_0_24px_rgba(16,185,129,0.14)]"
                          data-reveal-bound="1"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-lg bg-[#064E3B] text-[#34D399] flex items-center justify-center shrink-0"
                            >
                              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                                {"play_arrow"}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-headline text-[14px] font-bold text-[#34D399] leading-tight">
                                {"Início"}
                              </p>
                              <p
                                className="font-mono text-[10px] tracking-wider text-[#10B981]/80 uppercase mt-0.5"
                              >
                                {"INÍCIO"}
                              </p>
                            </div>
                          </div>
                          <span
                            className="absolute -right-[6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                        </div>
                        <div
                          className="absolute left-[555px] top-[32px] w-[245px] z-10 rounded-2xl border-2 border-[#3B82F6] bg-[#0E1930]/95 p-4 shadow-[0_0_24px_rgba(59,130,246,0.12)]"
                          data-reveal-bound="1"
                        >
                          <div className="flex items-center gap-3 pb-3">
                            <div
                              className="w-9 h-9 rounded-lg bg-[#1E3A8A]/60 text-[#60A5FA] flex items-center justify-center shrink-0"
                            >
                              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                                {"settings"}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-headline text-[14px] font-bold text-[#60A5FA] leading-tight">
                                {"Configurações"}
                              </p>
                              <p
                                className="font-mono text-[10px] tracking-wider text-[#60A5FA]/75 uppercase mt-0.5"
                              >
                                {"CONFIGURAÇÕES"}
                              </p>
                            </div>
                          </div>
                          <div className="flex justify-end text-[#64748B]">
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"edit"}
                            </span>
                          </div>
                          <span
                            className="absolute -left-[6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                          <span
                            className="absolute -right-[6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                        </div>
                        <div
                          className="absolute left-[140px] top-[290px] w-[245px] z-10 rounded-2xl border-2 border-[#22D3EE] bg-[#0A1822]/95 p-4 shadow-[0_0_26px_rgba(34,211,238,0.12)] flex flex-col gap-2.5"
                          data-reveal-bound="1"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-lg bg-[#0E3A47] text-[#22D3EE] flex items-center justify-center shrink-0"
                            >
                              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                                {"chat_bubble_outline"}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-headline text-[14px] font-bold text-[#22D3EE] leading-tight">
                                {"Menu"}
                              </p>
                              <p
                                className="font-mono text-[10px] tracking-wider text-[#22D3EE]/75 uppercase mt-0.5"
                              >
                                {"NÓ"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-[11px] font-mono text-[#94A3B8]">
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                {"bolt"}
                              </span>
                              {"1"}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                {"alt_route"}
                              </span>
                              {"4 ·"}
                            </span>
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <div
                              className="px-2.5 py-1.5 rounded-md bg-[#111827]/90 border border-[#1E293B] text-[12px] text-[#CBD5E1] font-body"
                            >
                              {"*Comercial*"}
                            </div>
                            <div
                              className="relative px-2.5 py-1.5 rounded-md bg-[#111827]/90 border border-[#1E293B] text-[12px] text-[#CBD5E1] font-body"
                            >
                              <span>
                                {"*Dúvidas*"}
                              </span>
                              <span
                                className="absolute -right-[23px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                                aria-hidden="true"
                              ></span>
                            </div>
                            <div
                              className="relative px-2.5 py-1.5 rounded-md bg-[#111827]/90 border border-[#1E293B] text-[12px] text-[#CBD5E1] font-body"
                            >
                              <span>
                                {"Suporte"}
                              </span>
                              <span
                                className="absolute -right-[23px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                                aria-hidden="true"
                              ></span>
                            </div>
                            <div
                              className="px-2.5 py-1.5 rounded-md bg-[#111827]/90 border border-[#1E293B] text-[12px] text-[#94A3B8] font-body"
                            >
                              {"Padrão"}
                            </div>
                          </div>
                          <div className="flex items-center justify-end gap-2.5 pt-1 text-[#64748B]">
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"edit"}
                            </span>
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"content_copy"}
                            </span>
                          </div>
                          <span
                            className="absolute -left-[6px] top-[142px] -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                          <span
                            className="absolute left-1/2 -bottom-[6px] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                        </div>
                        <div
                          className="absolute left-[402px] top-[438px] z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111827] border border-[#334155] text-[11px] font-body text-[#E2E8F0] shadow-md"
                        >
                          <span>
                            {"*Dúvidas*"}
                          </span>
                          <span className="text-[#64748B]">
                            {"×"}
                          </span>
                        </div>
                        <div
                          className="absolute left-[402px] top-[476px] z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111827] border border-[#334155] text-[11px] font-body text-[#E2E8F0] shadow-md"
                        >
                          <span>
                            {"Suporte"}
                          </span>
                          <span className="text-[#64748B]">
                            {"×"}
                          </span>
                        </div>
                        <div
                          className="absolute left-[555px] top-[220px] w-[245px] z-10 rounded-2xl border-2 border-[#22D3EE] bg-[#0A1822]/95 p-4 shadow-[0_0_24px_rgba(34,211,238,0.12)] flex flex-col gap-2.5"
                          data-reveal-bound="1"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-lg bg-[#0E3A47] text-[#22D3EE] flex items-center justify-center shrink-0"
                            >
                              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                                {"chat_bubble_outline"}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-headline text-[14px] font-bold text-[#22D3EE] leading-tight">
                                {"Duvidas"}
                              </p>
                              <p
                                className="font-mono text-[10px] tracking-wider text-[#22D3EE]/75 uppercase mt-0.5"
                              >
                                {"NÓ"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 text-[11px] font-mono text-[#94A3B8]">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0E3A47] border border-[#22D3EE]/40 text-[#22D3EE]"
                            >
                              <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                                {"bolt"}
                              </span>
                              <span>
                                {"auto"}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                {"bolt"}
                              </span>
                              {"1"}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                {"alt_route"}
                              </span>
                              {"1"}
                            </span>
                          </div>
                          <div
                            className="px-2.5 py-1.5 rounded-md bg-[#111827]/90 border border-[#1E293B] text-[12px] text-[#CBD5E1] font-mono inline-flex items-center gap-1.5"
                          >
                            <span
                              className="material-symbols-outlined text-[14px] text-[#F59E0B]"
                              aria-hidden="true"
                            >
                              {"bolt"}
                            </span>
                            <span>
                              {"auto"}
                            </span>
                          </div>
                          <div className="flex items-center justify-end gap-2.5 pt-1 text-[#64748B]">
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"edit"}
                            </span>
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"content_copy"}
                            </span>
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"delete"}
                            </span>
                          </div>
                          <span
                            className="absolute -left-[6px] top-[86px] -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                          <span
                            className="absolute left-1/2 -bottom-[6px] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                        </div>
                        <div
                          className="absolute left-[555px] top-[460px] w-[245px] z-10 rounded-2xl border-2 border-[#22D3EE] bg-[#0A1822]/95 p-4 shadow-[0_0_24px_rgba(34,211,238,0.12)] flex flex-col gap-2.5"
                          data-reveal-bound="1"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-lg bg-[#0E3A47] text-[#22D3EE] flex items-center justify-center shrink-0"
                            >
                              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                                {"chat_bubble_outline"}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-headline text-[14px] font-bold text-[#22D3EE] leading-tight">
                                {"Suporte"}
                              </p>
                              <p
                                className="font-mono text-[10px] tracking-wider text-[#22D3EE]/75 uppercase mt-0.5"
                              >
                                {"NÓ"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 text-[11px] font-mono text-[#94A3B8]">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0E3A47] border border-[#22D3EE]/40 text-[#22D3EE]"
                            >
                              <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                                {"bolt"}
                              </span>
                              <span>
                                {"auto"}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                {"bolt"}
                              </span>
                              {"1"}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                                {"alt_route"}
                              </span>
                              {"1"}
                            </span>
                          </div>
                          <div
                            className="px-2.5 py-1.5 rounded-md bg-[#111827]/90 border border-[#1E293B] text-[12px] text-[#CBD5E1] font-mono inline-flex items-center gap-1.5"
                          >
                            <span
                              className="material-symbols-outlined text-[14px] text-[#F59E0B]"
                              aria-hidden="true"
                            >
                              {"bolt"}
                            </span>
                            <span>
                              {"auto"}
                            </span>
                          </div>
                          <div className="flex items-center justify-end gap-2.5 pt-1 text-[#64748B]">
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"edit"}
                            </span>
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"content_copy"}
                            </span>
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {"delete"}
                            </span>
                          </div>
                          <span
                            className="absolute -left-[6px] top-[86px] -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                          <span
                            className="absolute left-1/2 -bottom-[6px] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#22D3EE] ring-2 ring-[#070A10]"
                            aria-hidden="true"
                          ></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  role="tabpanel"
                  id="panel-mapa"
                  aria-labelledby="tab-mapa"
                  tabIndex={0}
                  data-tab-panel="automacao"
                  className="hidden rounded-xl bg-light-surface border border-light-outline-variant overflow-hidden shadow-lg"
                >
                  <img
                    src="/images/landing-visual-6d950cdd9d.png"
                    alt="Mapa do agente de IA do CEConnect mostrando canais, base de conhecimento e transferência inteligente"
                    className="w-full h-auto block"
                   />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
