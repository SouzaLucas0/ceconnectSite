import type { CSSProperties } from "react";

export function MonitoringSection() {
  return (
    <section
      id="gestao-monitoramento"
      className="relative scroll-mt-20 overflow-hidden bg-navy text-on-navy py-section-lg"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{backgroundImage: "linear-gradient(to right, rgba(137, 206, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(137, 206, 255, 0.14) 1px, transparent 1px)", backgroundSize: "40px 40px", maskImage: "radial-gradient(ellipse 88% 78% at 50% 50%, #000 25%, transparent 92%)", WebkitMaskImage: "radial-gradient(ellipse 88% 78% at 50% 50%, #000 25%, transparent 92%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute top-[18%] right-[6%] w-[520px] h-[520px] rounded-full bg-emerald-bright/15 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute bottom-[22%] left-[6%] w-[520px] h-[520px] rounded-full bg-dark-secondary/15 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-light-surface/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-light-surface-container-low/10"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-16 lg:gap-20">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-bright/15 border border-emerald-bright/40 text-emerald-bright shadow-lg shadow-black/15"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {"monitoring"}
            </span>
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase tracking-wider"
            >
              {"Gestão e visibilidade"}
            </span>
          </div>
          <h2
            data-design-text-token="headline-lg"
            className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-on-navy text-balance"
          >
            {" Sua operação inteira sob controle. "}
            <span className="text-emerald-bright">
              {"Em uma única visão."}
            </span>
            {" "}
          </h2>
          <p
            data-design-text-token="body-lg"
            className="font-body text-body-lg text-on-navy-muted text-pretty"
          >
            {" Chega de perder tempo procurando conversas, tentando descobrir quem está atendendo ou perguntando quantos clientes estão esperando. "}
          </p>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-on-navy-muted/90 text-pretty max-w-2xl"
          >
            {" Com o CE Connect, sua equipe trabalha em um ambiente centralizado, enquanto os gestores acompanham os atendimentos e têm uma visão clara do desempenho de toda a operação. "}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div
              className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-dark-secondary/15 border border-dark-secondary/35 text-dark-secondary"
            >
              <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
                {"01. Painel de Atendimentos"}
              </span>
            </div>
            <h3
              data-design-text-token="headline-md"
              className="font-headline text-headline-md font-bold text-on-navy text-balance leading-snug"
            >
              {" Cada conversa no seu devido lugar. "}
              <span className="text-dark-secondary">
                {"Nenhum atendimento fora do radar."}
              </span>
              {" "}
            </h3>
            <div className="flex flex-col gap-3">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-navy-muted text-pretty"
              >
                {" Visualize os atendimentos em andamento e pendentes, acompanhe a distribuição entre atendentes e filas e tenha controle sobre o fluxo de conversas. "}
              </p>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-navy-muted text-pretty"
              >
                {" Identifique gargalos, redistribua demandas e intervenha rapidamente quando necessário. Sua operação organizada, mesmo nos momentos de maior movimento. "}
              </p>
            </div>
            <div
              className="rounded-2xl bg-navy-elevated/75 border border-dark-outline-variant/80 p-4 flex flex-col gap-2.5 shadow-lg shadow-black/15"
              data-reveal-bound="1"
            >
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase tracking-wider text-emerald-bright"
              >
                {"Destaques"}
              </span>
              <ul className="flex flex-col gap-2">
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-emerald-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                    {"Visão centralizada dos atendimentos."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-emerald-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                    {"Acompanhamento por atendente ou fila."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-emerald-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                    {"Identificação de conversas abertas e pendentes."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-emerald-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                    {"Transferência de atendimentos entre equipes e usuários."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-emerald-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {"check_circle"}
                  </span>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                    {"Supervisão das conversas sem precisar assumir o atendimento."}
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:col-span-7 relative" data-gestao-reveal="" data-reveal-bound="1">
            <div
              className="animate-ai-aura pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-dark-secondary/25 via-emerald-bright/20 to-transparent blur-2xl opacity-80"
              aria-hidden="true"
            ></div>
            <div
              data-tilt-bezel=""
              className="ce-product-preview relative rounded-2xl p-[1.5px] bg-gradient-to-br from-dark-secondary/60 via-emerald-bright/40 to-white/15 shadow-[0_28px_80px_-15px_rgba(0,0,0,0.7)] transition-transform duration-300 ease-out will-change-transform"
            >
              <div className="rounded-[15px] bg-[#0B112D]/95 p-2.5 sm:p-3 flex flex-col gap-2.5">
                <div
                  className="flex flex-wrap items-center justify-between gap-2 px-2 py-0.5 text-[11.5px] font-label"
                >
                  <span className="inline-flex items-center gap-2 text-emerald-bright">
                    <span className="w-2 h-2 rounded-full bg-emerald-bright animate-pulse" aria-hidden="true"></span>
                    <span>
                      {"Painel de Atendimentos · "}
                      <strong className="text-white">
                        {"Ao Vivo"}
                      </strong>
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="px-2.5 py-0.5 rounded-full bg-white/10 text-on-navy text-[10.5px] tabular-nums"
                    >
                      {"24 abertos"}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-full bg-emerald-bright/15 border border-emerald-bright/30 text-emerald-bright text-[10.5px] tabular-nums"
                    >
                      {"3 com IA"}
                    </span>
                  </div>
                </div>
                <div
                  id="ce-live-panel"
                  className="rounded-xl overflow-hidden border border-slate-200/80 bg-[#F8FAFC] text-slate-900 shadow-xl p-2.5 sm:p-3 flex flex-col gap-2.5 select-none"
                >
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-200/80"
                  >
                    <div>
                      <div className="flex items-center gap-1">
                        <span
                          className="font-headline font-bold text-[12.5px] sm:text-[13.5px] text-slate-900 leading-none"
                        >
                          {"Painel de Atendimentos"}
                        </span>
                        <span
                          className="material-symbols-outlined text-[12px] text-slate-400"
                          aria-hidden="true"
                        >
                          {"help"}
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        {"Visão geral dos atendimentos em tempo real"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        id="ce-panel-live-btn"
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 text-[9px] font-medium cursor-pointer"
                      >
                        <span
                          id="ce-panel-live-dot"
                          className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                        ></span>
                        <span>
                          {"Ao Vivo"}
                        </span>
                        <span
                          id="ce-panel-toggle-pill"
                          className="w-5 h-3 rounded-full bg-[#29D6F2] relative inline-flex items-center px-0.5 transition-colors"
                        >
                          <span
                            id="ce-panel-toggle-knob"
                            className="w-2 h-2 rounded-full bg-white shadow-sm translate-x-2 transition-transform"
                          ></span>
                        </span>
                      </button>
                      <div className="hidden sm:flex items-center gap-0.5 text-slate-500">
                        <span
                          className="w-5 h-5 rounded border border-slate-200 bg-white flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[11px]" aria-hidden="true">
                            {"refresh"}
                          </span>
                        </span>
                        <span
                          className="w-5 h-5 rounded border border-slate-200 bg-white flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[11px]" aria-hidden="true">
                            {"chat_bubble_outline"}
                          </span>
                        </span>
                        <span
                          className="w-5 h-5 rounded border border-slate-200 bg-white flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[11px]" aria-hidden="true">
                            {"schedule"}
                          </span>
                        </span>
                        <span
                          className="w-5 h-5 rounded border border-slate-200 bg-white flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[11px]" aria-hidden="true">
                            {"calendar_today"}
                          </span>
                        </span>
                      </div>
                      <button
                        type="button"
                        id="ce-panel-filter-btn"
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-[9px] font-medium transition-colors"
                      >
                        <span className="material-symbols-outlined text-[11px]" aria-hidden="true">
                          {"filter_alt"}
                        </span>
                        <span id="ce-panel-filter-label">
                          {"Filtros"}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    <div className="rounded-lg bg-white border border-slate-200/80 px-2.5 py-1.5">
                      <div className="flex items-center gap-1 text-[8.5px] text-slate-500">
                        <span
                          className="material-symbols-outlined text-[11px] text-slate-400"
                          aria-hidden="true"
                        >
                          {"chat_bubble_outline"}
                        </span>
                        <span>
                          {"Total Abertos"}
                        </span>
                      </div>
                      <p
                        id="ce-kpi-abertos"
                        className="font-headline font-bold text-sm text-slate-900 mt-0.5 tabular-nums"
                      >
                        {"25"}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200/80 px-2.5 py-1.5">
                      <div className="flex items-center gap-1 text-[8.5px] text-slate-500">
                        <span
                          className="material-symbols-outlined text-[11px] text-amber-500"
                          aria-hidden="true"
                        >
                          {"schedule"}
                        </span>
                        <span>
                          {"Pendentes"}
                        </span>
                      </div>
                      <p
                        id="ce-kpi-pendentes"
                        className="font-headline font-bold text-sm text-slate-900 mt-0.5 tabular-nums"
                      >
                        {"0"}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200/80 px-2.5 py-1.5">
                      <div className="flex items-center gap-1 text-[8.5px] text-slate-500">
                        <span
                          className="material-symbols-outlined text-[11px] text-sky-500"
                          aria-hidden="true"
                        >
                          {"group"}
                        </span>
                        <span>
                          {"Total Tickets"}
                        </span>
                      </div>
                      <p
                        id="ce-kpi-tickets"
                        className="font-headline font-bold text-sm text-slate-900 mt-0.5 tabular-nums"
                      >
                        {"25"}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200/80 px-2.5 py-1.5 relative">
                      <div className="flex items-center justify-between text-[8.5px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="material-symbols-outlined text-[11px] text-violet-500"
                            aria-hidden="true"
                          >
                            {"auto_awesome"}
                          </span>
                          <span>
                            {"Com agente de IA agora"}
                          </span>
                        </span>
                        <span
                          className="material-symbols-outlined text-[10px] text-slate-400"
                          aria-hidden="true"
                        >
                          {"info"}
                        </span>
                      </div>
                      <p
                        id="ce-kpi-ia"
                        className="font-headline font-bold text-sm text-slate-900 mt-0.5 tabular-nums"
                      >
                        {"4"}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    <div
                      className="ce-agent-col rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-1.5"
                      data-agent-type="human"
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-5 h-5 rounded-full bg-slate-800 text-white text-[8px] font-bold flex items-center justify-center shrink-0"
                        >
                          {"GR"}
                        </div>
                        <div className="min-w-0 leading-tight">
                          <p className="font-semibold text-[9.5px] text-slate-800 truncate">
                            {"Gustavo Ramos"}
                          </p>
                          <p className="text-[7.5px] text-slate-500">
                            {"Aberto: "}
                            <strong>
                              {"3"}
                            </strong>
                            {" Pendentes: "}
                            <strong>
                              {"0"}
                            </strong>
                            {" Total: "}
                            <strong>
                              {"3"}
                            </strong>
                          </p>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"LF"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Lucas Ferreira"}
                            </span>
                            <span
                              id="ce-badge-lucas"
                              className="px-1 rounded-full bg-emerald-600 text-white text-[7.5px] font-bold tabular-nums"
                            >
                              {"5"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"Imagem · Gustavo Ramos"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white font-medium">
                              {"Suporte"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"CEConnect Oficial"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79229 9m"}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"CM"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Clínica MedVida"}
                            </span>
                            <span
                              className="px-1 rounded-full bg-emerald-600 text-white text-[7.5px] font-bold"
                            >
                              {"1"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"nota 8783 · Gustavo Ramos"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white font-medium">
                              {"Suporte"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"CEConnect Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79637 27m"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="ce-agent-col rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-1.5"
                      data-agent-type="human"
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-5 h-5 rounded-full bg-slate-700 text-white text-[8px] font-bold flex items-center justify-center shrink-0"
                        >
                          {"RB"}
                        </div>
                        <div className="min-w-0 leading-tight">
                          <p className="font-semibold text-[9.5px] text-slate-800 truncate">
                            {"Renato Borges"}
                          </p>
                          <p className="text-[7.5px] text-slate-500">
                            {"Aberto: "}
                            <strong>
                              {"2"}
                            </strong>
                            {" Pendentes: "}
                            <strong>
                              {"0"}
                            </strong>
                            {" Total: "}
                            <strong>
                              {"2"}
                            </strong>
                          </p>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-amber-100 text-amber-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"MS"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Mariana Silva"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"Áudio · Renato Borges"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white font-medium">
                              {"Pós Vendas"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#78956 2d"}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"RM"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Rodrigo Martins"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"*Renato Borges*: est na ativa ai"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white font-medium">
                              {"Pós Vendas"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79957 2d"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="ce-agent-col rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-1.5"
                      data-agent-type="human"
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-5 h-5 rounded-full bg-indigo-900 text-white text-[8px] font-bold flex items-center justify-center shrink-0"
                        >
                          {"TC"}
                        </div>
                        <div className="min-w-0 leading-tight">
                          <p className="font-semibold text-[9.5px] text-slate-800 truncate">
                            {"Thiago M. Cardoso"}
                          </p>
                          <p className="text-[7.5px] text-slate-500">
                            {"Aberto: "}
                            <strong>
                              {"5"}
                            </strong>
                            {" Pendentes: "}
                            <strong>
                              {"0"}
                            </strong>
                            {" Total: "}
                            <strong>
                              {"5"}
                            </strong>
                          </p>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"AV"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Agro Vale Verde"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"*Thiago M. Cardoso*: pronto"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span
                              className="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white font-medium"
                            >
                              {"Comercial"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79609 1h"}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-slate-100 text-slate-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"MG"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Motos Giro Rápido"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"Ok · Thiago M. Cardoso"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span
                              className="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white font-medium"
                            >
                              {"Comercial"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79323 2h"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="ce-agent-col rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-1.5"
                      data-agent-type="human"
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-5 h-5 rounded-full bg-slate-800 text-white text-[8px] font-bold flex items-center justify-center shrink-0"
                        >
                          {"BP"}
                        </div>
                        <div className="min-w-0 leading-tight">
                          <p className="font-semibold text-[9.5px] text-slate-800 truncate">
                            {"Bruno Pires"}
                          </p>
                          <p className="text-[7.5px] text-slate-500">
                            {"Aberto: "}
                            <strong>
                              {"6"}
                            </strong>
                            {" Pendentes: "}
                            <strong>
                              {"0"}
                            </strong>
                            {" Total: "}
                            <strong>
                              {"6"}
                            </strong>
                          </p>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"SB"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Supermercado Boa Vista"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"*Bruno Pires*: está aberto na tela"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white font-medium">
                              {"Suporte"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79608 8m"}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-slate-100 text-slate-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"DL"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Depósito Logix Brasil"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"*Bruno Pires*: maravilha"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white font-medium">
                              {"Suporte"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79510 2h"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="ce-agent-col min-w-0 rounded-lg bg-white border border-cyan-300/90 ring-1 ring-cyan-200/60 p-2 flex flex-col gap-1.5"
                      data-agent-type="ai"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <div
                            className="w-5 h-5 rounded-full bg-cyan-50 text-cyan-600 border border-cyan-200 flex items-center justify-center shrink-0"
                          >
                            <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                              {"smart_toy"}
                            </span>
                          </div>
                          <div className="min-w-0 leading-tight">
                            <p className="font-semibold text-[9.5px] text-slate-800 truncate">
                              {"Samantha"}
                            </p>
                            <p className="text-[7.5px] text-slate-500">
                              {"Aberto: "}
                              <strong id="ce-samantha-count">
                                {"3"}
                              </strong>
                              {" Pendentes: "}
                              <strong>
                                {"0"}
                              </strong>
                              {" Total: "}
                              <strong>
                                {"3"}
                              </strong>
                            </p>
                          </div>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0"></span>
                      </div>
                      <div
                        id="ce-card-sofia"
                        className="ce-ticket-card min-w-0 rounded border border-cyan-200 bg-cyan-50/40 p-1.5 flex flex-col gap-0.5 transition-all duration-300 ring-2 ring-cyan-400/70"
                      >
                        <div className="flex items-center justify-between gap-1 min-w-0">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-violet-100 text-violet-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"SM"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Sofia Martins"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400 shrink-0"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1 min-w-0">
                          <span
                            id="ce-msg-sofia"
                            className="text-[8px] text-slate-600 truncate min-w-0 flex-1"
                          >
                            {"Orçamento enviado automaticamente em 2s"}
                          </span>
                          <span
                            id="ce-status-sofia"
                            className="shrink-0 whitespace-nowrap px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Qualificado IA"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-purple-600 text-white font-medium">
                              {"Vendas"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79615 35m"}
                          </span>
                        </div>
                      </div>
                      <div
                        id="ce-card-renato"
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-amber-100 text-amber-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"RL"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Renato Lima"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"Quero fechar a contratação do plano"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-purple-600 text-white font-medium">
                              {"Vendas"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79628 20m"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="ce-agent-col rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-1.5"
                      data-agent-type="human"
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-5 h-5 rounded-full bg-slate-700 text-white text-[8px] font-bold flex items-center justify-center shrink-0"
                        >
                          {"DS"}
                        </div>
                        <div className="min-w-0 leading-tight">
                          <p className="font-semibold text-[9.5px] text-slate-800 truncate">
                            {"Daniel Silva"}
                          </p>
                          <p className="text-[7.5px] text-slate-500">
                            {"Aberto: "}
                            <strong>
                              {"5"}
                            </strong>
                            {" Pendentes: "}
                            <strong>
                              {"0"}
                            </strong>
                            {" Total: "}
                            <strong>
                              {"5"}
                            </strong>
                          </p>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"MR"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Marcelo Rocha"}
                            </span>
                            <span
                              className="px-1 rounded-full bg-emerald-600 text-white text-[7.5px] font-bold"
                            >
                              {"1"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"Ok · Daniel Silva"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-orange-500 text-white font-medium">
                              {"Financeiro"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79719 agora"}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-ticket-card rounded border border-slate-200/80 bg-white p-1.5 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full bg-orange-100 text-orange-700 text-[7px] font-bold flex items-center justify-center shrink-0"
                            >
                              {"JM"}
                            </span>
                            <span className="font-semibold text-[9px] text-slate-800 truncate">
                              {"Juliana Mendes"}
                            </span>
                          </div>
                          <span
                            className="material-symbols-outlined text-[10px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"visibility"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[8px] text-slate-500 truncate">
                            {"*Daniel Silva*: Oi"}
                          </span>
                          <span
                            className="px-1.5 py-0.2 rounded-full bg-[#0EA5E9] text-white text-[7px] font-semibold"
                          >
                            {"Aberto"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[7px] pt-0.5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.2 rounded-full bg-orange-500 text-white font-medium">
                              {"Financeiro"}
                            </span>
                            <span className="px-1 py-0.2 rounded-full bg-slate-100 text-slate-600">
                              {"Ji-Paraná"}
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {"#79566 48m"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div
              className="lg:col-span-7 order-2 lg:order-1 relative"
              data-gestao-reveal=""
              data-reveal-bound="1"
            >
              <div
                className="animate-ai-aura pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-bl from-emerald-bright/25 via-dark-secondary/20 to-transparent blur-2xl opacity-80"
                aria-hidden="true"
              ></div>
              <div
                data-tilt-bezel=""
                className="ce-product-preview relative rounded-2xl p-[1.5px] bg-gradient-to-br from-emerald-bright/60 via-dark-secondary/45 to-white/15 shadow-[0_28px_80px_-15px_rgba(0,0,0,0.7)] transition-transform duration-300 ease-out will-change-transform"
              >
                <div className="rounded-[15px] bg-[#0B112D]/95 p-2.5 sm:p-3 flex flex-col gap-2.5">
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 px-2 py-0.5 text-[11.5px] font-label"
                  >
                    <span className="inline-flex items-center gap-2 text-dark-secondary">
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        {"insights"}
                      </span>
                      <span>
                        {"Dashboard & Insights de IA"}
                      </span>
                    </span>
                  </div>
                  <div
                    id="ce-live-dashboard"
                    className="rounded-xl overflow-hidden border border-slate-200/80 bg-[#F8FAFC] text-slate-900 shadow-xl p-2.5 sm:p-3 flex flex-col gap-2.5 select-none ce-charts-animate"
                  >
                    <div
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1.5 border-b border-slate-200/80"
                    >
                      <div>
                        <div className="flex items-center gap-1">
                          <span
                            className="font-headline font-bold text-[12.5px] sm:text-[13.5px] text-slate-900 leading-none"
                          >
                            {"Olá, Gestor!"}
                          </span>
                          <span
                            className="material-symbols-outlined text-[12px] text-slate-400"
                            aria-hidden="true"
                          >
                            {"help"}
                          </span>
                        </div>
                        <p className="text-[9px] text-slate-500 mt-0.5">
                          {"Painel de Controle"}
                        </p>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1">
                        <div className="flex flex-wrap items-center gap-1">
                          <div
                            className="flex items-center gap-0.5 bg-white border border-slate-200 rounded-md p-0.5"
                            role="group"
                            aria-label="Período do dashboard"
                          >
                            <button
                              type="button"
                              className="ce-dash-period px-1.5 py-0.5 rounded text-[8.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
                              data-period="hoje"
                            >
                              {"Hoje"}
                            </button>
                            <button
                              type="button"
                              className="ce-dash-period px-1.5 py-0.5 rounded text-[8.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
                              data-period="7d"
                            >
                              {"7 dias"}
                            </button>
                            <button
                              type="button"
                              className="ce-dash-period px-1.5 py-0.5 rounded text-[8.5px] font-semibold bg-[#0B133B] text-white transition-colors"
                              data-period="30d"
                            >
                              {"30 dias"}
                            </button>
                            <button
                              type="button"
                              className="ce-dash-period px-1.5 py-0.5 rounded text-[8.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
                              data-period="90d"
                            >
                              {"90 dias"}
                            </button>
                          </div>
                          <span
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[8.5px] text-slate-600"
                          >
                            {" "}
                            <span
                              className="w-4 h-2.5 rounded-full bg-slate-200 inline-flex items-center px-0.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                            </span>
                            {" Conversas "}
                          </span>
                          <span
                            className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[8.5px] text-slate-600"
                          >
                            {" "}
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"dashboard_customize"}
                            </span>
                            {" Personalizar "}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-[8px] text-slate-500">
                          <span>
                            {"De"}
                          </span>
                          <span
                            className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-mono"
                          >
                            {"15/09/2026"}
                          </span>
                          <span>
                            {"Até"}
                          </span>
                          <span
                            className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-mono"
                          >
                            {"14/12/2026"}
                          </span>
                          <span
                            className="px-2 py-0.5 rounded bg-[#29D6F2] text-slate-900 font-semibold inline-flex items-center gap-0.5"
                          >
                            {" "}
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"calendar_today"}
                            </span>
                            {" Gerar "}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="rounded-lg bg-gradient-to-r from-[#F9F6FF] via-[#FBF7FF] to-[#F3F8FF] border border-violet-200/80 p-2.5 flex flex-col gap-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="material-symbols-outlined text-[13px] text-violet-600"
                            aria-hidden="true"
                          >
                            {"auto_awesome"}
                          </span>
                          <span className="font-semibold text-[10px] text-slate-800">
                            {"Insights de IA"}
                          </span>
                          <span id="ce-ai-updated" className="text-[8.5px] text-slate-500">
                            {"· Atualizado em: 12:13"}
                          </span>
                          <span
                            className="hidden sm:inline-flex px-1.5 py-0.2 rounded bg-white/90 border border-slate-200 text-[7.5px] font-mono text-slate-500"
                          >
                            {"gpt-4.1-mini-2025-04-14 · openai"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 text-[8.5px] font-medium"
                          >
                            {" "}
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"history"}
                            </span>
                            {" Histórico "}
                          </span>
                          <button
                            type="button"
                            id="ce-ai-analyze-btn"
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white hover:bg-violet-50 border border-violet-200 text-violet-700 text-[8.5px] font-semibold transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"auto_awesome"}
                            </span>
                            <span>
                              {"Analisar"}
                            </span>
                          </button>
                        </div>
                      </div>
                      <ul
                        id="ce-ai-insights-list"
                        className="flex flex-col gap-0.5 text-[8.5px] text-slate-700 leading-snug transition-opacity duration-300"
                      >
                        <li className="flex items-start gap-1">
                          <span className="w-1 h-1 rounded-full bg-violet-500 mt-1 shrink-0"></span>
                          <span>
                            {"Alta demanda concentrada no Suporte (1.770 tickets): recomenda-se escala estratégica para otimização do TMA de 11h."}
                          </span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="w-1 h-1 rounded-full bg-violet-500 mt-1 shrink-0"></span>
                          <span>
                            {"Oportunidade de autoatendimento: 887 tickets de dúvidas recorrentes podem ser mitigados com melhorias na base de conhecimento."}
                          </span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="w-1 h-1 rounded-full bg-violet-500 mt-1 shrink-0"></span>
                          <span>
                            {"Distribuição operacional recomendada: balanceamento de carga entre atendentes para manter a qualidade e evitar sobrecarga."}
                          </span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="w-1 h-1 rounded-full bg-violet-500 mt-1 shrink-0"></span>
                          <span>
                            {"WhatsApp Oficial como canal líder: concentra 2.365 atendimentos, destacando-se pela preferência e eficiência no contato."}
                          </span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="w-1 h-1 rounded-full bg-violet-500 mt-1 shrink-0"></span>
                          <span>
                            {"Excelente resolutividade: apenas 22 tickets em aberto e 1 pendente, refletindo alto controle e fluxo contínuo de atendimento."}
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"Total de Atendimentos"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"chat_bubble_outline"}
                            </span>
                          </span>
                        </div>
                        <p
                          id="ce-dash-total"
                          className="font-headline font-bold text-sm text-slate-900 tabular-nums"
                        >
                          {"2.399"}
                        </p>
                        <span
                          id="ce-dash-total-delta"
                          className="text-[7.5px] font-semibold text-emerald-600"
                        >
                          {"↗ 2.5% vs. período anterior"}
                        </span>
                        <svg
                          viewBox="0 0 120 20"
                          className="w-full h-4 overflow-hidden mt-1"
                          aria-hidden="true"
                        >
                          <path
                            className="ce-spark-path"
                            pathLength={100}
                            strokeDasharray="100"
                            style={{"--ce-delay": "0ms"} as CSSProperties}
                            d="M2,14 L10,9 L18,13 L26,8 L34,14 L42,7 L50,13 L58,6 L66,12 L74,7 L82,14 L90,6 L98,11 L106,5 L116,6"
                            fill="none"
                            stroke="#1D4ED8"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <circle
                            cx="116"
                            cy="6"
                            r="2"
                            fill="#1D4ED8"
                            className="animate-ping"
                            style={{transformOrigin: "116px 6px"} as CSSProperties}
                          ></circle>
                          <circle cx="116" cy="6" r="1.8" fill="#1D4ED8"></circle>
                        </svg>
                      </div>
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"Demanda Ativa"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"call"}
                            </span>
                          </span>
                        </div>
                        <p
                          id="ce-dash-ativa"
                          className="font-headline font-bold text-sm text-slate-900 tabular-nums"
                        >
                          {"81"}
                        </p>
                        <span
                          id="ce-dash-ativa-delta"
                          className="text-[7.5px] font-semibold text-emerald-600"
                        >
                          {"↗ 28.6% vs. período anterior"}
                        </span>
                        <svg
                          viewBox="0 0 120 20"
                          className="w-full h-4 overflow-hidden mt-1"
                          aria-hidden="true"
                        >
                          <path
                            className="ce-spark-path"
                            pathLength={100}
                            strokeDasharray="100"
                            style={{"--ce-delay": "90ms"} as CSSProperties}
                            d="M2,13 L10,16 L18,9 L26,14 L34,8 L42,13 L50,7 L58,15 L66,10 L74,6 L82,13 L90,8 L98,12 L106,7 L118,9"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"Demanda Receptiva"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"person_add"}
                            </span>
                          </span>
                        </div>
                        <p className="font-headline font-bold text-sm text-slate-900 tabular-nums">
                          {"2.317"}
                        </p>
                        <span className="text-[7.5px] font-semibold text-emerald-600">
                          {"↗ 2.3% vs. período anterior"}
                        </span>
                        <svg
                          viewBox="0 0 120 20"
                          className="w-full h-4 overflow-hidden mt-1"
                          aria-hidden="true"
                        >
                          <path
                            className="ce-spark-path"
                            pathLength={100}
                            strokeDasharray="100"
                            style={{"--ce-delay": "180ms"} as CSSProperties}
                            d="M2,13 L10,7 L18,14 L26,8 L34,15 L42,9 L50,13 L58,6 L66,14 L74,9 L82,6 L90,14 L98,8 L106,12 L118,10"
                            fill="none"
                            stroke="#8B5CF6"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"Novos Contatos"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"group"}
                            </span>
                          </span>
                        </div>
                        <p className="font-headline font-bold text-sm text-slate-900 tabular-nums">
                          {"77"}
                        </p>
                        <span className="text-[7.5px] font-semibold text-rose-600">
                          {"↘ 2.5% vs. período anterior"}
                        </span>
                        <svg
                          viewBox="0 0 120 20"
                          className="w-full h-4 overflow-hidden mt-1"
                          aria-hidden="true"
                        >
                          <path
                            className="ce-spark-path"
                            pathLength={100}
                            strokeDasharray="100"
                            style={{"--ce-delay": "270ms"} as CSSProperties}
                            d="M2,10 L10,15 L18,8 L26,14 L34,9 L42,15 L50,9 L58,14 L66,7 L74,15 L82,8 L90,13 L98,9 L106,14 L118,12"
                            fill="none"
                            stroke="#D97706"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"TMA"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"schedule"}
                            </span>
                          </span>
                        </div>
                        <p
                          id="ce-dash-tma"
                          className="font-headline font-bold text-sm text-slate-900 tabular-nums"
                        >
                          {"11h 2min"}
                        </p>
                        <span className="text-[7.5px] font-semibold text-emerald-600">
                          {"↘ 32.9% vs. período anterior"}
                        </span>
                        <span className="text-[7px] text-slate-400">
                          {"Tempo Médio de Atendimento"}
                        </span>
                      </div>
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"TME"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"hourglass_empty"}
                            </span>
                          </span>
                        </div>
                        <p className="font-headline font-bold text-sm text-slate-900 tabular-nums">
                          {"28min 21s"}
                        </p>
                        <span className="text-[7.5px] font-semibold text-emerald-600">
                          {"↘ 15% vs. período anterior"}
                        </span>
                        <span className="text-[7px] text-slate-400">
                          {"Tempo Médio de Espera"}
                        </span>
                      </div>
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"TPR"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"chat"}
                            </span>
                          </span>
                        </div>
                        <p
                          id="ce-dash-tpr"
                          className="font-headline font-bold text-sm text-slate-900 tabular-nums"
                        >
                          {"5min 52s"}
                        </p>
                        <span className="text-[7.5px] font-semibold text-rose-600">
                          {"↗ 25.3% vs. período anterior"}
                        </span>
                        <span className="text-[7px] text-slate-400">
                          {"Tempo de Primeira Resposta"}
                        </span>
                      </div>
                      <div
                        className="rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between text-[8px] text-slate-500">
                          <span>
                            {"TTE"}
                          </span>
                          <span
                            className="w-4 h-4 rounded bg-cyan-50 text-cyan-600 flex items-center justify-center"
                          >
                            <span className="material-symbols-outlined text-[10px]" aria-hidden="true">
                              {"timer"}
                            </span>
                          </span>
                        </div>
                        <p className="font-headline font-bold text-sm text-slate-900 tabular-nums">
                          {"35min 3s"}
                        </p>
                        <span className="text-[7.5px] font-semibold text-rose-600">
                          {"↗ 10.7% vs. período anterior"}
                        </span>
                        <span className="text-[7px] text-slate-400">
                          {"Tempo Total de Espera"}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <div
                        className="ce-chart-card rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col items-center gap-1.5"
                        style={{"--ce-delay": "80ms"} as CSSProperties}
                      >
                        <p className="text-[9px] font-semibold text-slate-700 self-start">
                          {"Por Fila"}
                        </p>
                        <svg
                          viewBox="0 0 42 42"
                          className="ce-donut-enter w-14 h-14 -rotate-90"
                          style={{"--ce-delay": "140ms"} as CSSProperties}
                          aria-hidden="true"
                        >
                          <circle cx="21" cy="21" r="14" fill="transparent" stroke="#E2E8F0" strokeWidth="6"></circle>
                          <circle
                            id="ce-donut-fila-1"
                            cx="21"
                            cy="21"
                            r="14"
                            fill="transparent"
                            stroke="#2563EB"
                            strokeWidth="6"
                            strokeDasharray="62 88"
                            className="transition-all duration-700"
                          ></circle>
                          <circle
                            id="ce-donut-fila-2"
                            cx="21"
                            cy="21"
                            r="14"
                            fill="transparent"
                            stroke="#34D399"
                            strokeWidth="6"
                            strokeDasharray="22 88"
                            strokeDashoffset="-62"
                            className="transition-all duration-700"
                          ></circle>
                          <circle
                            cx="21"
                            cy="21"
                            r="14"
                            fill="transparent"
                            stroke="#F59E0B"
                            strokeWidth="6"
                            strokeDasharray="2.5 88"
                            strokeDashoffset="-84"
                          ></circle>
                          <circle
                            cx="21"
                            cy="21"
                            r="14"
                            fill="transparent"
                            stroke="#E11D48"
                            strokeWidth="6"
                            strokeDasharray="1.5 88"
                            strokeDashoffset="-86.5"
                          ></circle>
                        </svg>
                        <div
                          className="flex flex-wrap justify-center gap-x-1.5 gap-y-0.5 text-[7px] text-slate-600"
                        >
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            {"Suporte"}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            {"Dúvidas"}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            {"Financ."}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                            {"Comerc."}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-chart-card rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col items-center gap-1.5"
                        style={{"--ce-delay": "180ms"} as CSSProperties}
                      >
                        <p className="text-[9px] font-semibold text-slate-700 self-start">
                          {"Por Status"}
                        </p>
                        <svg
                          viewBox="0 0 42 42"
                          className="ce-pie-enter w-14 h-14 -rotate-6"
                          style={{"--ce-delay": "240ms"} as CSSProperties}
                          aria-hidden="true"
                        >
                          <circle
                            cx="21"
                            cy="21"
                            r="10.5"
                            fill="transparent"
                            stroke="#2563EB"
                            strokeWidth="21"
                            strokeDasharray="64 66"
                          ></circle>
                          <circle
                            cx="21"
                            cy="21"
                            r="10.5"
                            fill="transparent"
                            stroke="#34D399"
                            strokeWidth="21"
                            strokeDasharray="1.5 66"
                            strokeDashoffset="-64"
                          ></circle>
                          <circle
                            cx="21"
                            cy="21"
                            r="10.5"
                            fill="transparent"
                            stroke="#FFFFFF"
                            strokeWidth="21"
                            strokeDasharray="0.5 66"
                            strokeDashoffset="-65.5"
                          ></circle>
                        </svg>
                        <div
                          className="flex flex-wrap justify-center gap-x-1.5 gap-y-0.5 text-[7px] text-slate-600"
                        >
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            {"Encerrado"}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            {"Em aberto"}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            {"Pendente"}
                          </span>
                        </div>
                      </div>
                      <div
                        className="ce-chart-card rounded-lg bg-white border border-slate-200/80 p-2 flex flex-col items-center gap-1.5"
                        style={{"--ce-delay": "280ms"} as CSSProperties}
                      >
                        <p className="text-[9px] font-semibold text-slate-700 self-start">
                          {"Por Canal"}
                        </p>
                        <svg
                          viewBox="0 0 42 42"
                          className="ce-donut-enter w-14 h-14 -rotate-90"
                          style={{"--ce-delay": "340ms"} as CSSProperties}
                          aria-hidden="true"
                        >
                          <circle cx="21" cy="21" r="14" fill="transparent" stroke="#E2E8F0" strokeWidth="6"></circle>
                          <circle
                            cx="21"
                            cy="21"
                            r="14"
                            fill="transparent"
                            stroke="#2563EB"
                            strokeWidth="6"
                            strokeDasharray="84 88"
                          ></circle>
                          <circle
                            cx="21"
                            cy="21"
                            r="14"
                            fill="transparent"
                            stroke="#34D399"
                            strokeWidth="6"
                            strokeDasharray="4 88"
                            strokeDashoffset="-84"
                          ></circle>
                        </svg>
                        <div
                          className="flex flex-wrap justify-center gap-x-1.5 gap-y-0.5 text-[7px] text-slate-600"
                        >
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            {"WhatsApp Oficial"}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            {"Não Oficial"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-5">
              <div
                className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-emerald-bright/15 border border-emerald-bright/35 text-emerald-bright"
              >
                <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
                  {"02. Dashboard e Indicadores"}
                </span>
              </div>
              <h3
                data-design-text-token="headline-md"
                className="font-headline text-headline-md font-bold text-on-navy text-balance leading-snug"
              >
                {" Não basta atender. "}
                <span className="text-emerald-bright">
                  {"É preciso saber como sua operação está performando."}
                </span>
                {" "}
              </h3>
              <div className="flex flex-col gap-3">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-on-navy-muted text-pretty"
                >
                  {" Transforme os dados dos atendimentos em informações estratégicas. "}
                </p>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-on-navy-muted text-pretty"
                >
                  {" Acompanhe indicadores de produtividade, volume de conversas, tempos de espera e atendimento. Descubra onde estão os gargalos, identifique oportunidades de melhoria e tome decisões com base em dados reais. "}
                </p>
              </div>
              <div
                className="rounded-2xl bg-navy-elevated/75 border border-dark-outline-variant/80 p-4 flex flex-col gap-2.5 shadow-lg shadow-black/15"
                data-reveal-bound="1"
              >
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase tracking-wider text-dark-secondary"
                >
                  {"O que você consegue acompanhar"}
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                      {"Volume total de atendimentos."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                      {"Demanda ativa e receptiva."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                      {"Tempo médio de espera (TME)."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                      {"Tempo médio de atendimento (TMA)."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                      {"Distribuição de atendimentos por fila, canal e status."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {"check_circle"}
                    </span>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-navy">
                      {"Desempenho individual dos atendentes."}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div
          className="relative rounded-2xl p-[1.5px] bg-gradient-to-r from-emerald-bright/50 via-dark-secondary/45 to-emerald-bright/50 shadow-2xl"
          data-reveal-bound="1"
        >
          <div
            className="rounded-[15px] bg-navy-elevated/95 px-6 py-8 sm:px-10 sm:py-10 text-center flex flex-col items-center gap-4"
          >
            <div className="flex flex-col items-center gap-2 max-w-2xl">
              <p
                data-design-text-token="title-md"
                className="font-headline text-title-md font-bold text-emerald-bright"
              >
                {" Mais controle para quem gerencia. Mais organização para quem atende. "}
              </p>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-navy-muted text-pretty"
              >
                {" Com o CE Connect, sua empresa deixa de apenas responder mensagens e passa a gerenciar toda a experiência de atendimento. "}
              </p>
            </div>
            <div className="w-16 h-px bg-dark-outline-variant my-1" aria-hidden="true"></div>
            <blockquote
              data-design-text-token="headline-md"
              className="font-headline text-title-lg md:text-headline-md font-bold text-on-navy text-balance max-w-4xl leading-snug"
            >
              {" “Você enxerga a operação. Sua equipe controla os atendimentos. "}
              <span className="text-emerald-bright">
                {"Seus resultados deixam de ser uma incógnita."}
              </span>
              {"” "}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
