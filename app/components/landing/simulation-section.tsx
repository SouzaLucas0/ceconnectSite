import type { CSSProperties } from "react";

export function SimulationSection() {
  return (
    <section id="simulacao" className="relative overflow-hidden bg-navy text-on-navy py-section-lg">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{backgroundImage: "linear-gradient(to right, rgba(137, 206, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(137, 206, 255, 0.14) 1px, transparent 1px)", backgroundSize: "40px 40px", maskImage: "radial-gradient(ellipse 85% 75% at 50% 55%, #000 25%, transparent 90%)", WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 55%, #000 25%, transparent 90%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-[55%] right-[6%] -translate-y-1/2 w-[580px] h-[580px] rounded-full bg-emerald-bright/20 blur-[110px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-[20%] left-[8%] w-[420px] h-[420px] rounded-full bg-dark-secondary/15 blur-[100px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-light-surface/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-light-surface/10"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-12 lg:gap-14">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <div
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-bright/15 border border-emerald-bright/45 shadow-lg shadow-emerald-bright/10"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-bright opacity-75"
              ></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-bright"></span>
            </span>
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase tracking-wider text-emerald-bright"
            >
              {"Simulação interativa ao vivo"}
            </span>
          </div>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-on-navy text-balance"
            data-reveal-bound="1"
          >
            {" Não acredite no que a gente diz. "}
            <span className="text-emerald-bright">
              {"Teste a IA agora mesmo."}
            </span>
            {" "}
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-on-navy-muted text-pretty max-w-2xl"
          >
            {" Converse com o Agente de IA do CEConnect como se fosse um cliente real no WhatsApp e veja na hora como ele atende, tira dúvidas e qualifica vendas. "}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <p
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase tracking-wider text-dark-secondary flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {"bolt"}
                </span>
                <span>
                  {"Escolha um cenário e teste em 1 clique"}
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                disabled
                aria-disabled="true"
                data-prompt="Consigo criar um agente para fazer orçamento?"
                className="ce-quick-prompt group relative w-full text-left p-4 rounded-xl bg-navy-elevated/90 border border-dark-outline-variant hover:border-emerald-bright/80 hover:bg-navy-elevated hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-black/15 flex items-start gap-3.5"
                data-reveal-bound="1"
              >
                <div
                  className="w-10 h-10 rounded-lg bg-emerald-bright/15 border border-emerald-bright/30 text-emerald-bright flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {"storefront"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[11px] uppercase tracking-wider text-emerald-bright">
                      {"Lead pedindo orçamento"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[17px] text-emerald-bright transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      {"send"}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-navy mt-1 leading-snug">
                    {"“Consigo criar um agente para fazer orçamento?”"}
                  </p>
                </div>
              </button>
              <button
                type="button"
                disabled
                aria-disabled="true"
                data-prompt="Como funciona o atendimento automático 24h no WhatsApp da minha empresa?"
                className="ce-quick-prompt group relative w-full text-left p-4 rounded-xl bg-navy-elevated/90 border border-dark-outline-variant hover:border-dark-secondary/80 hover:bg-navy-elevated hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-black/15 flex items-start gap-3.5"
                data-reveal-bound="1"
              >
                <div
                  className="w-10 h-10 rounded-lg bg-dark-secondary/15 border border-dark-secondary/30 text-dark-secondary flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {"schedule_send"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[11px] uppercase tracking-wider text-dark-secondary">
                      {"Atendimento fora do horário"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[17px] text-dark-secondary transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      {"send"}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-navy mt-1 leading-snug">
                    {"“Como funciona o atendimento automático 24h no WhatsApp?”"}
                  </p>
                </div>
              </button>
              <button
                type="button"
                disabled
                aria-disabled="true"
                data-prompt="Consigo transferir o cliente para um vendedor humano sem perder o histórico?"
                className="ce-quick-prompt group relative w-full text-left p-4 rounded-xl bg-navy-elevated/90 border border-dark-outline-variant hover:border-emerald-bright/80 hover:bg-navy-elevated hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-black/15 flex items-start gap-3.5"
                data-reveal-bound="1"
              >
                <div
                  className="w-10 h-10 rounded-lg bg-emerald-bright/15 border border-emerald-bright/30 text-emerald-bright flex items-center justify-center shrink-0 mt-0.5"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {"support_agent"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[11px] uppercase tracking-wider text-emerald-bright">
                      {"Transbordo para equipe"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[17px] text-emerald-bright transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      {"send"}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-navy mt-1 leading-snug">
                    {"“Consigo transferir para um vendedor sem perder o histórico?”"}
                  </p>
                </div>
              </button>
            </div>
            <div className="pt-1 flex flex-col gap-4">
              <button
                id="ce-focus-chat-btn"
                type="button"
                disabled
                aria-disabled="true"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-label-lg shadow-xl shadow-emerald-bright/25 hover:bg-light-surface transition-all duration-200"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {"chat"}
                </span>
                <span>
                  {"Escrever minha própria pergunta"}
                </span>
                <span
                  className="material-symbols-outlined text-[18px] hidden lg:inline-block"
                  aria-hidden="true"
                >
                  {"arrow_forward"}
                </span>
              </button>
              <div
                className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-navy-elevated/60 border border-dark-outline-variant/70"
              >
                <div>
                  <p className="font-headline text-title-md text-emerald-bright tabular-nums">
                    {"< 2 seg"}
                  </p>
                  <p className="font-body text-[12px] text-on-navy-muted">
                    {"Resposta da IA"}
                  </p>
                </div>
                <div className="border-l border-dark-outline-variant/60 pl-3">
                  <p className="font-headline text-title-md text-on-navy">
                    {"24h / 7d"}
                  </p>
                  <p className="font-body text-[12px] text-on-navy-muted">
                    {"Sem fila parada"}
                  </p>
                </div>
                <div className="border-l border-dark-outline-variant/60 pl-3">
                  <p className="font-headline text-title-md text-dark-secondary">
                    {"1 clique"}
                  </p>
                  <p className="font-body text-[12px] text-on-navy-muted">
                    {"Vai pro humano"}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 relative">
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-emerald-bright/30 via-dark-secondary/25 to-emerald-bright/15 blur-2xl opacity-85"
              aria-hidden="true"
            ></div>
            <div
              id="ce-chat-stage-frame"
              className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-emerald-bright/70 via-dark-secondary/45 to-white/15 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.65)] transition-all duration-300"
              data-reveal-bound="1"
            >
              <div className="rounded-[15px] bg-[#0E1742]/95 p-2 sm:p-2.5 flex flex-col gap-2">
                <div className="flex items-center justify-between px-2.5 py-1 text-[11.5px] font-label">
                  <span className="inline-flex items-center gap-2 text-emerald-bright">
                    <span className="w-2 h-2 rounded-full bg-emerald-bright animate-pulse" aria-hidden="true"></span>
                    <span>
                      {"IA conectada · Digite abaixo e pressione "}
                      <strong className="text-white">
                        {"Enter"}
                      </strong>
                    </span>
                  </span>
                  <span
                    className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-on-navy-muted text-[10.5px]"
                  >
                    <span
                      className="material-symbols-outlined text-[13px] text-emerald-bright"
                      aria-hidden="true"
                    >
                      {"verified"}
                    </span>
                    <span>
                      {"WhatsApp Oficial"}
                    </span>
                  </span>
                </div>
                <div
                  className="rounded-xl bg-white text-[#1E293B] border border-dark-outline-variant shadow-2xl overflow-hidden flex flex-col"
                >
                  <div
                    className="px-4 py-3 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <div
                          className="w-10 h-10 rounded-full bg-navy/10 border border-navy/10 flex items-center justify-center overflow-hidden"
                        >
                          <img
                            src="https://lh3.googleusercontent.com/aida/ALJJyrAr3js9IoDQipW3-MNpqwae0pDQRbSdNVDAfl8wo09euIUIDBzqgkTKXt2QfrfYk36u3PShvPgeXT1A0X1KxO5y6YclZoM0VZZo-rd5QYJK8mnGUnET6piNj7_xf0MCpsPLZQ7G5IFvTl5k4QYr7sEIx5_P6c4elVZytVlDA4aMj2iIaP-oU65HcnD6u8O0SZQFysSxvqbuT_SY0KTmXwklDMv9OhwJC3v13IY6bsoGWByUPZTX6ptof-w"
                            alt="Agente de IA do CEConnect"
                            className="w-full h-full object-cover object-top"
                           />
                        </div>
                        <span
                          className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#25D366] border-2 border-white flex items-center justify-center"
                        >
                          <span
                            className="material-symbols-outlined text-[10px] text-white leading-none"
                            aria-hidden="true"
                          >
                            {"chat"}
                          </span>
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p
                          className="font-title text-[15px] font-semibold text-[#0F172A] leading-tight truncate"
                        >
                          {"Agente de IA do CEConnect"}
                        </p>
                        <p className="font-body text-[11px] text-[#64748B] leading-tight truncate mt-0.5">
                          {"#78618 · 55698888-8888 · Seu Cliente"}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span
                            className="px-2 py-0.5 rounded-full bg-[#00C47D] text-white font-label text-[10px] font-semibold leading-none"
                          >
                            {"Suporte"}
                          </span>
                          <span
                            className="px-2 py-0.5 rounded-full bg-[#0044FF] text-white font-label text-[10px] font-semibold leading-none"
                          >
                            {"Comercial"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2.5 text-[#334155] shrink-0">
                      <button
                        type="button"
                        title="Devolver"
                        className="hover:text-[#0F172A] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"undo"}
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Resolver"
                        className="text-[#16A34A] hover:text-[#15803D] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                          {"check_circle"}
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Transferir"
                        className="hover:text-[#0F172A] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"swap_horiz"}
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Ao vivo"
                        className="hover:text-[#0F172A] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"sensors"}
                        </span>
                      </button>
                      <button type="button" title="Mídia" className="hover:text-[#0F172A] transition-colors">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"image"}
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Compartilhar"
                        className="hover:text-[#0F172A] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"share"}
                        </span>
                      </button>
                      <button type="button" title="Buscar" className="hover:text-[#0F172A] transition-colors">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"search"}
                        </span>
                      </button>
                      <button
                        type="button"
                        title="Mais opções"
                        className="hover:text-[#0F172A] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"more_horiz"}
                        </span>
                      </button>
                      <button
                        id="ce-chat-config-btn"
                        type="button"
                        title="Informações do assistente"
                        className="hover:text-[#0F172A] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"info"}
                        </span>
                      </button>
                      <button type="button" title="Fechar" className="hover:text-[#0F172A] transition-colors">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"close"}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div
                    id="ce-chat-config-panel"
                    className="hidden bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-[12px]"
                  >
                    <p className="text-[#334155]">
                      {"As mensagens são processadas pelo servidor CEConnect. O uso é limitado a 50 mensagens por período de 24 horas."}
                    </p>
                  </div>
                  <div
                    className="relative bg-[#EFEAE2]"
                    style={{backgroundImage: "radial-gradient(rgba(15, 23, 42, 0.045) 1px, transparent 1px), radial-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px)", backgroundSize: "26px 26px", backgroundPosition: "0 0, 13px 13px"} as CSSProperties}
                  >
                    <div
                      id="ce-chat-messages"
                      className="h-[360px] overflow-y-auto px-4 py-4 flex flex-col gap-3 scroll-smooth"
                    >
                      <div className="flex items-start gap-2 max-w-[82%]">
                        <div
                          className="w-7 h-7 rounded-full bg-[#CBD5E1] text-[#94A3B8] flex items-center justify-center shrink-0 overflow-hidden mt-0.5"
                        >
                          <span className="material-symbols-outlined text-[20px] mt-1" aria-hidden="true">
                            {"person"}
                          </span>
                        </div>
                        <div
                          className="bg-white rounded-xl rounded-tl-sm px-3 py-2 shadow-sm border border-black/[0.04]"
                        >
                          <p className="text-[11px] font-semibold text-[#06B6D4] leading-tight mb-0.5">
                            {"Seu Assistente Virtual"}
                          </p>
                          <p className="text-[13.5px] text-[#0F172A] leading-snug break-words">
                            {"Olá, qual a sua dúvida em relação aos agentes de IA do CEConnect?"}
                          </p>
                          <p className="text-[10px] text-[#64748B] text-right mt-1 leading-none">
                            {"Agora"}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute right-3 bottom-4 flex flex-col gap-1.5 z-10">
                      <button
                        id="ce-chat-scroll-top"
                        type="button"
                        title="Ir para o topo"
                        className="w-8 h-8 rounded-full bg-[#29D6F2] text-[#0F172A] shadow-md flex items-center justify-center hover:bg-[#1BC4DF] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"keyboard_double_arrow_up"}
                        </span>
                      </button>
                      <button
                        id="ce-chat-scroll-bottom"
                        type="button"
                        title="Ir para o final"
                        className="w-8 h-8 rounded-full bg-[#29D6F2] text-[#0F172A] shadow-md flex items-center justify-center hover:bg-[#1BC4DF] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {"keyboard_double_arrow_down"}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div
                    id="ce-chat-form"
                    role="group"
                    aria-label="Enviar mensagem no chat"
                    className="bg-white border-t border-[#E2E8F0] px-3 py-2.5 flex items-center gap-2.5"
                  >
                    <button
                      id="ce-chat-signed-toggle"
                      type="button"
                      disabled
                      aria-disabled="true"
                      role="switch"
                      aria-checked="true"
                      className="flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <span
                        id="ce-chat-signed-track"
                        className="w-8 h-4 rounded-full bg-[#29D6F2] relative transition-colors"
                      >
                        <span
                          id="ce-chat-signed-thumb"
                          className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform"
                        ></span>
                      </span>
                      <span className="text-[11.5px] text-[#334155] font-medium">
                        {"Assinado"}
                      </span>
                    </button>
                    <div
                      className="flex-1 flex items-center rounded-xl border border-[#29D6F2] bg-white pl-3 pr-1.5 py-1 focus-within:ring-2 focus-within:ring-[#29D6F2]/30"
                    >
                      <input
                        id="ce-chat-input"
                        type="text"
                        disabled
                        aria-disabled="true"
                        placeholder="Digite uma mensagem... (/ para atalhos)"
                        autoComplete="off"
                        className="w-full bg-transparent text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                       />
                      <button
                        id="ce-chat-send"
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Enviar mensagem (Enter)"
                        className="w-7 h-7 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          {"arrow_upward"}
                        </span>
                      </button>
                    </div>
                    <button
                      type="button"
                      title="Gravar áudio"
                      className="text-[#475569] hover:text-[#0F172A] shrink-0"
                    >
                      <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                        {"mic"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
