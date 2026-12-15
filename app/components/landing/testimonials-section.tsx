import type { CSSProperties } from "react";

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden bg-[#EAF2FE] text-light-on-surface py-section-lg"
      style={{backgroundImage: "radial-gradient(rgba(11, 19, 59, 0.055) 1px, transparent 1px)", backgroundSize: "24px 24px"} as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-navy/10 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#F3F8FF]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute -top-20 left-1/4 w-[380px] h-[380px] rounded-full opacity-25 blur-3xl"
        aria-hidden="true"
        style={{background: "radial-gradient(circle, rgba(20, 217, 138, 0.28), transparent 70%)"} as CSSProperties}
      ></div>
      <div
        className="pointer-events-none absolute -bottom-20 right-1/4 w-[380px] h-[380px] rounded-full opacity-25 blur-3xl"
        style={{background: "radial-gradient(circle, rgba(41, 214, 242, 0.25), transparent 70%)"} as CSSProperties}
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-4">
            <div
              className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-navy text-on-navy shadow-sm font-mono text-[11px] uppercase tracking-wider"
            >
              <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" aria-hidden="true"></span>
              <span>
                {"Histórias reais · Fotos e vídeos de clientes"}
              </span>
            </div>
            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface leading-tight"
              data-reveal-bound="1"
            >
              {" Quem usa o CEConnect "}
              <span className="text-[#059669]">
                {"responde em segundos"}
              </span>
              {" e vende mais. "}
            </h2>
            <p
              data-design-text-token="body-lg"
              className="font-body text-body-lg text-light-on-surface-variant"
            >
              {" Assista aos relatos em vídeo e veja como equipes comerciais, clínicas e operações B2B centralizaram o WhatsApp. "}
            </p>
          </div>
          <div
            className="ce-carousel-controls flex items-center gap-3 self-start lg:self-end"
            data-reveal-bound="1"
          >
            <span
              id="ce-carousel-counter"
              className="font-mono text-xs text-light-on-surface-variant px-3 py-1.5 rounded-full bg-white border border-light-outline-variant shadow-sm"
            >
              {"01 / 04"}
            </span>
            <button
              type="button"
              id="ce-carousel-prev"
              aria-label="Depoimento anterior"
              className="w-11 h-11 rounded-full bg-white hover:bg-light-surface-container-low border border-light-outline-variant text-navy flex items-center justify-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-navy/30"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {"arrow_back"}
              </span>
            </button>
            <button
              type="button"
              id="ce-carousel-next"
              aria-label="Próximo depoimento"
              className="w-11 h-11 rounded-full bg-navy hover:bg-navy/90 text-on-navy flex items-center justify-center shadow-[0_10px_24px_rgba(11,19,59,0.2)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-navy/40"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {"arrow_forward"}
              </span>
            </button>
          </div>
        </div>
        <div className="overflow-hidden" id="ce-testimonials-viewport">
          <div
            id="ce-testimonials-track"
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{willChange: "transform", transform: "translate3d(0px, 0px, 0px)"} as CSSProperties}
          >
            <article
              className="ce-testimonial-card shrink-0 w-full lg:w-[calc(50%-12px)] relative rounded-3xl bg-white border border-light-outline-variant shadow-[0_14px_38px_rgba(11,19,59,0.06)] flex flex-col justify-between overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="relative aspect-video w-full overflow-hidden bg-navy group cursor-pointer ce-video-trigger"
                data-video-author="Mariana Costa"
                data-video-role="Diretora Comercial · Grupo Vértice Imóveis"
                data-video-duration="01:42"
                data-video-metric="-72% tempo de resposta"
                data-video-poster="../../images/depoimento_video_mariana.jpg"
                data-video-quote="Antes cada corretor usava o próprio WhatsApp e a gente perdia leads quentes no fim de semana. Hoje tudo entra em uma única fila, o agente de IA já qualifica o imóvel e distribui na hora."
                role="button"
                tabIndex={0}
                aria-label="Assistir depoimento em vídeo de Mariana Costa"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrA-PDOrr1NI76EuX74M5Wecl2rKqBaRC7ziIlgaPBoNlLz4wGyl8xF4vy_LFnJJRAJBTB04xbO15U3G1RTc6VmUcdVUsMJ3Uv1RwhSAIHHrs0PammueKTx8hI2KOOjm3656ZDv8hBfFQxkmQpSktR1bIbZqSRPXPG2XtXNwmuSeoCp2ZeOmyfo-TPHUZbbWET-HzoNZN12hyGdDlWqIPhgEbWwIjEn5h1y0dgEiGawyKoOU-JhZIwBQkspFMmEOHNjZ8A"
                  alt="Depoimento em vídeo de Mariana Costa, Diretora Comercial do Grupo Vértice Imóveis"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                 />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-navy/35"
                ></div>
                <div
                  className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/80 backdrop-blur-md border border-white/20 text-white font-mono text-[11px]"
                >
                  <span className="material-symbols-outlined text-[14px] text-[#34D399]" aria-hidden="true">
                    {"videocam"}
                  </span>
                  <span>
                    {"Vídeo · 01:42"}
                  </span>
                </div>
                <div
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14D98A] text-navy font-mono font-medium text-[11px] shadow-sm"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    {"trending_up"}
                  </span>
                  <span>
                    {"-72% tempo de resposta"}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="w-16 h-16 rounded-full bg-white/95 group-hover:bg-[#14D98A] text-navy flex items-center justify-center shadow-[0_14px_34px_rgba(11,19,59,0.45)] transition-all duration-300 group-hover:scale-110"
                  >
                    <span
                      className="material-symbols-outlined text-[32px] ml-0.5"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"play_arrow"}
                    </span>
                  </span>
                </div>
                <div
                  className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white/90 text-xs font-mono"
                >
                  <span>
                    {"Clique para assistir o relato"}
                  </span>
                  <span>
                    {"HD · Legendas PT-BR"}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-1 text-[#059669]" aria-label="5 de 5 estrelas">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                  </div>
                  <blockquote className="font-body text-body-md text-light-on-surface leading-relaxed">
                    {" “Antes cada corretor usava o próprio WhatsApp e a gente perdia leads quentes no fim de semana. Hoje tudo entra em uma única fila, o agente de IA já qualifica o imóvel e distribui na hora.” "}
                  </blockquote>
                </div>
                <div
                  className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrA-PDOrr1NI76EuX74M5Wecl2rKqBaRC7ziIlgaPBoNlLz4wGyl8xF4vy_LFnJJRAJBTB04xbO15U3G1RTc6VmUcdVUsMJ3Uv1RwhSAIHHrs0PammueKTx8hI2KOOjm3656ZDv8hBfFQxkmQpSktR1bIbZqSRPXPG2XtXNwmuSeoCp2ZeOmyfo-TPHUZbbWET-HzoNZN12hyGdDlWqIPhgEbWwIjEn5h1y0dgEiGawyKoOU-JhZIwBQkspFMmEOHNjZ8A"
                      alt="Mariana Costa"
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#14D98A]/40 shrink-0"
                     />
                    <div>
                      <p className="font-title text-title-sm text-light-on-surface">
                        {"Mariana Costa"}
                      </p>
                      <p className="font-body text-xs text-light-on-surface-variant">
                        {"Diretora Comercial · Grupo Vértice Imóveis"}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono text-[11px] text-[#059669] hidden sm:inline-flex items-center gap-1"
                  >
                    {" "}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {"verified"}
                    </span>
                    {" 18 vendedores "}
                  </span>
                </div>
              </div>
            </article>
            <article
              className="ce-testimonial-card shrink-0 w-full lg:w-[calc(50%-12px)] relative rounded-3xl bg-white border border-light-outline-variant shadow-[0_14px_38px_rgba(11,19,59,0.06)] flex flex-col justify-between overflow-hidden"
              data-reveal-bound="1"
            >
              <div
                className="relative aspect-video w-full overflow-hidden bg-navy group cursor-pointer ce-video-trigger"
                data-video-author="Rafael Nogueira"
                data-video-role="Sócio-Fundador · Clínica OdontoPrime"
                data-video-duration="01:18"
                data-video-metric="+41% agendamentos"
                data-video-poster="../../images/depoimento_video_rafael.jpg"
                data-video-quote="A recepção não dava conta do volume de mensagens pela manhã. Com o fluxo automático e o agente de IA do CEConnect, o paciente já sai com horário pré-agendado mesmo às 22h."
                role="button"
                tabIndex={0}
                aria-label="Assistir depoimento em vídeo de Rafael Nogueira"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrAhuLSLJptAc5BJThE-DHV7nBvZaFkzpgwRmooXX72n8nTW6hnm632-9v5FdXUQPgRMCV1YUAz1cvbvI01BKsxVQVfm_aVBRZtHEFBCzdECIqLmCEBptbuStScptaNf0EtA6M5sKiNddc_nC5il2-I86WUrLVnbOl6Hybs8V4bTZZgIr3aG_Af3yJy3rNuaRICGrRol1YHHQP3uapPbCkTym6Qe0I6MrPDbzunHPmPLiJG_iP1TFpbcCef7c2QFTyuj"
                  alt="Depoimento em vídeo de Rafael Nogueira, Sócio-Fundador da Clínica OdontoPrime"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                 />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-navy/35"
                ></div>
                <div
                  className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/80 backdrop-blur-md border border-white/20 text-white font-mono text-[11px]"
                >
                  <span className="material-symbols-outlined text-[14px] text-[#29D6F2]" aria-hidden="true">
                    {"videocam"}
                  </span>
                  <span>
                    {"Vídeo · 01:18"}
                  </span>
                </div>
                <div
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#29D6F2] text-navy font-mono font-medium text-[11px] shadow-sm"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    {"event_available"}
                  </span>
                  <span>
                    {"+41% agendamentos"}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="w-16 h-16 rounded-full bg-white/95 group-hover:bg-[#29D6F2] text-navy flex items-center justify-center shadow-[0_14px_34px_rgba(11,19,59,0.45)] transition-all duration-300 group-hover:scale-110"
                  >
                    <span
                      className="material-symbols-outlined text-[32px] ml-0.5"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"play_arrow"}
                    </span>
                  </span>
                </div>
                <div
                  className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white/90 text-xs font-mono"
                >
                  <span>
                    {"Clique para assistir o relato"}
                  </span>
                  <span>
                    {"HD · Legendas PT-BR"}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-1 text-[#059669]" aria-label="5 de 5 estrelas">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                  </div>
                  <blockquote className="font-body text-body-md text-light-on-surface leading-relaxed">
                    {" “A recepção não dava conta do volume de mensagens pela manhã. Com o fluxo automático e o agente de IA do CEConnect, o paciente já sai com horário pré-agendado mesmo às 22h.” "}
                  </blockquote>
                </div>
                <div
                  className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrAhuLSLJptAc5BJThE-DHV7nBvZaFkzpgwRmooXX72n8nTW6hnm632-9v5FdXUQPgRMCV1YUAz1cvbvI01BKsxVQVfm_aVBRZtHEFBCzdECIqLmCEBptbuStScptaNf0EtA6M5sKiNddc_nC5il2-I86WUrLVnbOl6Hybs8V4bTZZgIr3aG_Af3yJy3rNuaRICGrRol1YHHQP3uapPbCkTym6Qe0I6MrPDbzunHPmPLiJG_iP1TFpbcCef7c2QFTyuj"
                      alt="Rafael Nogueira"
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#29D6F2]/40 shrink-0"
                     />
                    <div>
                      <p className="font-title text-title-sm text-light-on-surface">
                        {"Rafael Nogueira"}
                      </p>
                      <p className="font-body text-xs text-light-on-surface-variant">
                        {"Sócio-Fundador · Clínica OdontoPrime"}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono text-[11px] text-[#059669] hidden sm:inline-flex items-center gap-1"
                  >
                    {" "}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {"verified"}
                    </span>
                    {" IA 24h ativa "}
                  </span>
                </div>
              </div>
            </article>
            <article
              className="ce-testimonial-card shrink-0 w-full lg:w-[calc(50%-12px)] relative rounded-3xl bg-white border border-light-outline-variant shadow-[0_14px_38px_rgba(11,19,59,0.06)] flex flex-col justify-between overflow-hidden"
              data-reveal-bound="1"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-navy">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrC4LJq_Wm4ORdcKHMidbn9u-H00ICaqlsSi_XSfVwaxTseVAL7t-xA96qJArSJ9dYfkDXu82VVJsTmrd1vIx8wqP8kWRqQBkCK0B2n2gkrA1oXqiXJoHU8nYksvMoKsQAO-U89KJgVzmTsKPIhe2lfkYGWWA0yZ5gBqJk4whHaSlbTYEk5a-ppE2risbbdOasa3h8qtESoh1x63HMeDLJJm7XEhG7KwdO5VWI7ihl7UHTOkjIIWXkI7JozJ9UL472o"
                  alt="Camila Ferreira, Head de Operações da LogiSul Distribuidora"
                  className="w-full h-full object-cover"
                 />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-navy/25"
                ></div>
                <div
                  className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/80 backdrop-blur-md border border-white/20 text-white font-mono text-[11px]"
                >
                  <span className="material-symbols-outlined text-[14px] text-[#34D399]" aria-hidden="true">
                    {"photo_camera"}
                  </span>
                  <span>
                    {"Foto · Estudo de caso"}
                  </span>
                </div>
                <div
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14D98A] text-navy font-mono font-medium text-[11px] shadow-sm"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    {"bolt"}
                  </span>
                  <span>
                    {"3,4x mais orçamentos"}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-1 text-[#059669]" aria-label="5 de 5 estrelas">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                  </div>
                  <blockquote className="font-body text-body-md text-light-on-surface leading-relaxed">
                    {" “O painel de gestão em tempo real mudou nossa operação. Consigo ver quem está esperando há mais de 5 minutos, acompanhar o funil comercial e zerar atendimentos duplicados.” "}
                  </blockquote>
                </div>
                <div
                  className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrC4LJq_Wm4ORdcKHMidbn9u-H00ICaqlsSi_XSfVwaxTseVAL7t-xA96qJArSJ9dYfkDXu82VVJsTmrd1vIx8wqP8kWRqQBkCK0B2n2gkrA1oXqiXJoHU8nYksvMoKsQAO-U89KJgVzmTsKPIhe2lfkYGWWA0yZ5gBqJk4whHaSlbTYEk5a-ppE2risbbdOasa3h8qtESoh1x63HMeDLJJm7XEhG7KwdO5VWI7ihl7UHTOkjIIWXkI7JozJ9UL472o"
                      alt="Camila Ferreira"
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#14D98A]/40 shrink-0"
                     />
                    <div>
                      <p className="font-title text-title-sm text-light-on-surface">
                        {"Camila Ferreira"}
                      </p>
                      <p className="font-body text-xs text-light-on-surface-variant">
                        {"Head de Operações · LogiSul Distribuidora"}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono text-[11px] text-[#059669] hidden sm:inline-flex items-center gap-1"
                  >
                    {" "}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {"verified"}
                    </span>
                    {" Funil CRM "}
                  </span>
                </div>
              </div>
            </article>
            <article
              className="ce-testimonial-card shrink-0 w-full lg:w-[calc(50%-12px)] relative rounded-3xl bg-white border border-light-outline-variant shadow-[0_14px_38px_rgba(11,19,59,0.06)] flex flex-col justify-between overflow-hidden"
              data-reveal-bound="1"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-navy">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrBHhhMxyEHVvTBbM30PYKsFVC3LCLrJaFJEAig5PmbsRA9h_voWUBc2jZ7XwfJE9jOHodWmyqOyCuJ3VpP9gEOECg-ExwyfdQxkKL3wy4nxNafL7F7O-KGRPrjNziKKQvvNmu7O9ROBYWfhswZ28RwIZ8bpM3X4jwCiG3dE_U7Ph8CWGQVZPWlV57s_R2rMKqmb8UZ_wH971iAfzRB7AGX769W7906vMcd_XFq5bsM2gQvG6NtcMysfddU1ivEAEQ"
                  alt="Lucas Almeida, Gerente de Vendas da AutoCenter Paulista"
                  className="w-full h-full object-cover"
                 />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-navy/25"
                ></div>
                <div
                  className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/80 backdrop-blur-md border border-white/20 text-white font-mono text-[11px]"
                >
                  <span className="material-symbols-outlined text-[14px] text-[#29D6F2]" aria-hidden="true">
                    {"photo_camera"}
                  </span>
                  <span>
                    {"Foto · Estudo de caso"}
                  </span>
                </div>
                <div
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#29D6F2] text-navy font-mono font-medium text-[11px] shadow-sm"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    {"payments"}
                  </span>
                  <span>
                    {"+58% conversão"}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-1 text-[#059669]" aria-label="5 de 5 estrelas">
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                      aria-hidden="true"
                    >
                      {"star"}
                    </span>
                  </div>
                  <blockquote className="font-body text-body-md text-light-on-surface leading-relaxed">
                    {" “Saímos de 4 celulares espalhados na bancada para uma central única com histórico completo do cliente. O retorno veio já na primeira semana de implantação guiada.” "}
                  </blockquote>
                </div>
                <div
                  className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src="https://lh3.googleusercontent.com/aida/ALJJyrBHhhMxyEHVvTBbM30PYKsFVC3LCLrJaFJEAig5PmbsRA9h_voWUBc2jZ7XwfJE9jOHodWmyqOyCuJ3VpP9gEOECg-ExwyfdQxkKL3wy4nxNafL7F7O-KGRPrjNziKKQvvNmu7O9ROBYWfhswZ28RwIZ8bpM3X4jwCiG3dE_U7Ph8CWGQVZPWlV57s_R2rMKqmb8UZ_wH971iAfzRB7AGX769W7906vMcd_XFq5bsM2gQvG6NtcMysfddU1ivEAEQ"
                      alt="Lucas Almeida"
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#29D6F2]/40 shrink-0"
                     />
                    <div>
                      <p className="font-title text-title-sm text-light-on-surface">
                        {"Lucas Almeida"}
                      </p>
                      <p className="font-body text-xs text-light-on-surface-variant">
                        {"Gerente de Vendas · AutoCenter Paulista"}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono text-[11px] text-[#059669] hidden sm:inline-flex items-center gap-1"
                  >
                    {" "}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {"verified"}
                    </span>
                    {" API Oficial Meta "}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div
          className="flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Navegação de depoimentos"
        >
          <button
            type="button"
            className="ce-carousel-dot h-2 w-8 rounded-full bg-navy transition-all duration-300"
            data-slide="0"
            aria-label="Ir para depoimento 1"
            aria-selected="true"
          ></button>
          <button
            type="button"
            className="ce-carousel-dot h-2 w-2 rounded-full bg-navy/20 hover:bg-navy/40 transition-all duration-300"
            data-slide="1"
            aria-label="Ir para depoimento 2"
            aria-selected="false"
          ></button>
          <button
            type="button"
            className="ce-carousel-dot h-2 w-2 rounded-full bg-navy/20 hover:bg-navy/40 transition-all duration-300"
            data-slide="2"
            aria-label="Ir para depoimento 3"
            aria-selected="false"
          ></button>
          <button
            type="button"
            className="ce-carousel-dot h-2 w-2 rounded-full bg-navy/20 hover:bg-navy/40 transition-all duration-300"
            data-slide="3"
            aria-label="Ir para depoimento 4"
            aria-selected="false"
          ></button>
        </div>
      </div>
      <div
        id="ce-video-modal"
        className="fixed inset-0 z-50 hidden items-center justify-center bg-navy/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ce-video-modal-author"
      >
        <div
          className="relative w-full max-w-2xl rounded-3xl bg-navy border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden text-on-navy"
        >
          <div className="relative aspect-video w-full bg-black overflow-hidden">
            <img
              id="ce-video-modal-poster"
              src="/images/landing-visual-be31f5ac50.svg"
              alt=""
              className="w-full h-full object-cover opacity-85"
             />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/50"
            ></div>
            <button
              type="button"
              id="ce-video-modal-close"
              aria-label="Fechar vídeo"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy/80 hover:bg-white text-white hover:text-navy border border-white/20 flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {"close"}
              </span>
            </button>
            <div
              className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14D98A] text-navy font-mono font-medium text-xs"
            >
              <span className="w-2 h-2 rounded-full bg-navy animate-pulse"></span>
              <span id="ce-video-modal-metric"></span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3">
              <div className="px-4 py-2.5 rounded-xl bg-navy/85 backdrop-blur-md border border-white/15">
                <p id="ce-video-modal-quote" className="font-body text-sm text-white leading-snug"></p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  id="ce-video-modal-playpause"
                  className="w-9 h-9 rounded-full bg-[#14D98A] text-navy flex items-center justify-center shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{fontVariationSettings: "'FILL' 1"} as CSSProperties}
                    aria-hidden="true"
                  >
                    {"pause"}
                  </span>
                </button>
                <div className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
                  <div
                    id="ce-video-modal-progress"
                    className="h-full w-1/3 bg-gradient-to-r from-[#14D98A] to-[#29D6F2] rounded-full transition-all duration-300"
                  ></div>
                </div>
                <span id="ce-video-modal-duration" className="font-mono text-xs text-white/90">
                  {"01:42"}
                </span>
              </div>
            </div>
          </div>
          <div className="px-6 py-4 flex items-center justify-between gap-4 border-t border-white/10">
            <div>
              <p id="ce-video-modal-author" className="font-title text-title-sm text-on-navy"></p>
              <p id="ce-video-modal-role" className="font-body text-xs text-on-navy-muted"></p>
            </div>
            <a
              href="https://wa.me/556992712747?text=Ol%C3%A1!%20Vi%20os%20depoimentos%20e%20quero%20conhecer%20o%20CEConnect."
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#14D98A] text-navy font-title text-xs font-semibold hover:bg-[#34D399] transition-colors"
            >
              <span>
                {"Quero esse resultado"}
              </span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                {"arrow_forward"}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
