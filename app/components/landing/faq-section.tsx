import type { CSSProperties } from "react";

export function FaqSection() {
  return (
    <section id="duvidas" className="relative overflow-hidden bg-[#EAF2FE] py-section-lg">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F3F8FF]/85 to-transparent"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-navy/10"
        aria-hidden="true"
      ></div>
      <div className="relative z-10 max-w-3xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <h2
          data-design-text-token="headline-lg"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-center"
          data-reveal-bound="1"
        >
          {" Dúvidas frequentes "}
        </h2>
        <div
          data-component-id="accordion-group"
          data-component-type="accordion"
          data-component-variant="group"
          className="w-full flex flex-col gap-gutter-sm"
        >
          <details
            open
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Preciso trocar meu número de WhatsApp?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Não. Usamos o número que sua empresa já tem, conectado pela API oficial do WhatsApp."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Quantas pessoas podem atender ao mesmo tempo?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Depende do plano escolhido: até 3 atendentes no Essencial, até 10 no Profissional e atendentes ilimitados no plano Ilimitado, todos usando o mesmo número simultaneamente."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"A IA substitui minha equipe?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Não. A IA atende dúvidas repetitivas, qualifica o cliente e faz pré-orçamentos 24h por dia, transferindo para o atendente humano certo com todo o histórico quando necessário."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Funciona no celular?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Sim. O painel do CEConnect é responsivo e pode ser instalado como aplicativo no celular ou acessado pelo navegador."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Preciso saber programar?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Não. Nossa equipe faz a implantação com você e o editor visual permite montar fluxos arrastando blocos sem código."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Preciso ter servidor ou instalar algo?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Não. O CEConnect roda 100% em nuvem, sem precisar de servidor próprio ou instalação local."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Funciona com a API oficial do WhatsApp?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Sim, temos integração nativa com a API Oficial do WhatsApp (WABA) para maior estabilidade, templates aprovados e botões interativos."}
              </p>
            </div>
          </details>
          <details
            className="rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg group"
            data-reveal-bound="1"
          >
            <summary
              className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface"
            >
              <span data-design-text-token="title-md">
                {"Posso testar antes de contratar?"}
              </span>
              <span
                className="material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change group-open:rotate-180"
                aria-hidden="true"
              >
                {"expand_more"}
              </span>
            </summary>
            <div className="pt-gutter-md">
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                {"Sim! Oferecemos demonstração gratuita ao vivo com o WhatsApp da sua empresa e garantia total de reembolso em até 7 dias."}
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
