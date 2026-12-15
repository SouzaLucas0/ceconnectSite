import type { CSSProperties } from "react";

export function SiteFooter() {
  return (
    <footer
      id="contato"
      className="relative overflow-hidden bg-navy text-on-navy pt-section-lg pb-10"
      style={{backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)", backgroundSize: "26px 26px"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-gradient-to-r from-emerald/20 via-dark-secondary/15 to-emerald/10 blur-[130px]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-light-surface-container-low/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-12">
        <div
          className="rounded-3xl p-[1.5px] bg-gradient-to-br from-emerald-bright/50 via-dark-secondary/35 to-dark-outline-variant shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]"
          data-reveal-bound="1"
        >
          <div
            className="rounded-[23px] bg-[#0A102E]/95 backdrop-blur p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            style={{backgroundImage: "radial-gradient(circle at 90% 15%, rgba(16, 185, 129, 0.14), transparent 45%)"} as CSSProperties}
          >
            <div className="lg:col-span-7 flex flex-col items-start gap-5">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-bright/15 border border-emerald-bright/30 text-emerald-bright"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-bright animate-pulse" aria-hidden="true"></span>
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider">
                  {"Atendimento online agora"}
                </span>
              </div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-on-navy text-balance"
              >
                {" Pronto para atender melhor "}
                <span className="text-emerald-bright">
                  {"e vender mais?"}
                </span>
                {" "}
              </h2>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-navy-muted text-pretty max-w-xl"
              >
                {" Fale direto com um especialista da CEConnect no WhatsApp e veja na prática como organizar sua operação. "}
              </p>
              <div className="w-full flex flex-col gap-2.5 pt-1">
                <span className="font-label text-[11.5px] uppercase tracking-wider text-on-navy-muted">
                  {"Escolha o assunto para iniciar:"}
                </span>
                <div
                  className="flex flex-wrap gap-2.5"
                  role="group"
                  aria-label="Escolher assunto da conversa"
                >
                  <a
                    href="https://wa.me/556992712747?text=Quero%20contratar%20para%20minha%20empresa"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-footer-topic="Quero contratar para minha empresa"
                    className="footer-topic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-label font-semibold bg-emerald-bright/20 border border-emerald-bright text-emerald-bright transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {"rocket_launch"}
                    </span>
                    <span>
                      {"Quero contratar para minha empresa"}
                    </span>
                  </a>
                  <a
                    href="https://wa.me/556992712747?text=Quero%20ver%20uma%20demonstra%C3%A7%C3%A3o"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-footer-topic="Quero ver uma demonstração"
                    className="footer-topic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-label font-semibold bg-white/5 border border-dark-outline-variant text-on-navy hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {"play_circle"}
                    </span>
                    <span>
                      {"Quero ver uma demonstração"}
                    </span>
                  </a>
                  <a
                    href="https://wa.me/556992712747?text=J%C3%A1%20sou%20cliente%2C%20preciso%20de%20suporte"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-footer-topic="Já sou cliente, preciso de suporte"
                    className="footer-topic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-label font-semibold bg-white/5 border border-dark-outline-variant text-on-navy hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {"support_agent"}
                    </span>
                    <span>
                      {"Já sou cliente, preciso de suporte"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5" data-reveal-bound="1">
              <div
                className="rounded-2xl bg-navy-elevated/90 border border-dark-outline-variant p-6 sm:p-7 flex flex-col gap-5 shadow-xl"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-xl bg-emerald-bright/15 border border-emerald-bright/30 text-emerald-bright flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        {"chat"}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline text-[14px] font-bold text-on-navy">
                        {"WhatsApp Comercial"}
                      </span>
                      <span className="font-body text-[12px] text-on-navy-muted">
                        {"Atendimento humano imediato"}
                      </span>
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full bg-white/10 text-dark-secondary font-label text-[10.5px] font-semibold"
                  >
                    {"Oficial"}
                  </span>
                </div>
                <div className="py-4 border-y border-dark-outline-variant flex flex-col gap-1">
                  <span className="font-label text-[11px] uppercase tracking-wider text-on-navy-muted">
                    {"Telefone / WhatsApp"}
                  </span>
                  <p
                    className="font-headline text-[30px] sm:text-[34px] leading-tight font-bold text-on-navy tabular-nums tracking-tight"
                  >
                    {" 69 9271-2747 "}
                  </p>
                  <p className="font-body text-[12px] text-on-navy-muted">
                    {"Seg–Sex: 08h–12h e 14h–18h"}
                  </p>
                </div>
                <a
                  id="footer-wa-cta"
                  href="https://wa.me/556992712747?text=Quero%20contratar%20para%20minha%20empresa"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-component-id="button-with-icon"
                  data-component-type="button"
                  data-component-variant="with-icon"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-bright text-on-emerald-bright font-label text-[14.5px] font-bold shadow-lg shadow-emerald-bright/25 hover:bg-light-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {"chat"}
                  </span>
                  <span>
                    {"Iniciar conversa agora"}
                  </span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {"arrow_forward"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-4 border-b border-dark-outline-variant pb-10"
        >
          <div className="lg:col-span-5 flex flex-col gap-4 pr-0 lg:pr-8" data-reveal-bound="1">
            <div className="flex items-center gap-3">
              <img src="/logo-ceconnect.png" alt="" className="h-8 w-10 object-cover" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-headline text-[18px] font-bold text-on-navy leading-none">
                  {"CEConnect"}
                </span>
                <span className="font-label text-[11px] text-on-navy-muted pt-1">
                  {"Atendimento inteligente no WhatsApp"}
                </span>
              </div>
            </div>
            <p className="font-body text-[13.5px] text-on-navy-muted leading-relaxed">
              {" Centralize conversas, automatize fluxos com IA 24h e acompanhe toda a operação da sua equipe em tempo real. "}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span
                className="px-2.5 py-1 rounded-full bg-white/5 border border-dark-outline-variant font-label text-[11px] text-on-navy-muted"
              >
                {"API Oficial WhatsApp"}
              </span>
              <span
                className="px-2.5 py-1 rounded-full bg-white/5 border border-dark-outline-variant font-label text-[11px] text-on-navy-muted"
              >
                {"100% em Nuvem"}
              </span>
              <span
                className="px-2.5 py-1 rounded-full bg-white/5 border border-dark-outline-variant font-label text-[11px] text-on-navy-muted"
              >
                {"Suporte Humano"}
              </span>
            </div>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-3" data-reveal-bound="1">
            <h3 className="font-headline text-[13px] font-bold uppercase tracking-wider text-on-navy">
              {"Plataforma"}
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-[13.5px] text-on-navy-muted">
              <li>
                <a href="#recursos" className="hover:text-emerald-bright transition-colors">
                  {"Recursos do painel"}
                </a>
              </li>
              <li>
                <a href="#agentes-ia" className="hover:text-emerald-bright transition-colors">
                  {"Agentes de IA 24h"}
                </a>
              </li>
              <li>
                <a href="#automacao" className="hover:text-emerald-bright transition-colors">
                  {"Chatbots e automação"}
                </a>
              </li>
              <li>
                <a href="#gestao-monitoramento" className="hover:text-emerald-bright transition-colors">
                  {"Gestão e indicadores"}
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-3" data-reveal-bound="1">
            <h3 className="font-headline text-[13px] font-bold uppercase tracking-wider text-on-navy">
              {"Explorar"}
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-[13.5px] text-on-navy-muted">
              <li>
                <a href="#simulacao" className="hover:text-emerald-bright transition-colors">
                  {"Simulação ao vivo"}
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-emerald-bright transition-colors">
                  {"Planos e preços"}
                </a>
              </li>
              <li>
                <a href="#duvidas" className="hover:text-emerald-bright transition-colors">
                  {"Dúvidas frequentes"}
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-3" data-reveal-bound="1">
            <h3 className="font-headline text-[13px] font-bold uppercase tracking-wider text-on-navy">
              {"Acesso"}
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-[13.5px] text-on-navy-muted">
              <li>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-1.5 text-emerald-bright font-semibold hover:underline"
                >
                  <span>
                    {"Área do cliente"}
                  </span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {"arrow_forward"}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/556992712747"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-bright transition-colors"
                >
                  {"Falar com vendas"}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/556992712747"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-bright transition-colors"
                >
                  {"Suporte técnico"}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-on-navy-muted"
        >
          <p className="font-body text-center sm:text-left">
            {" Uma solução "}
            <span className="text-on-navy font-semibold">
              {"CEConnect"}
            </span>
            {" · Todos os direitos reservados. "}
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-dark-outline-variant text-on-navy hover:bg-white/10 transition-colors font-label text-[12px]"
          >
            <span>
              {"Voltar ao topo"}
            </span>
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              {"arrow_upward"}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
