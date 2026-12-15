# CEConnect

Landing page migrada para Next.js com App Router e Tailwind CSS compilado localmente.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para gerar e executar a versão de produção, use `npm run build` e `npm start`.

A landing page é renderizada por componentes React em `app/components/landing`. Os estilos globais estão em `app/globals.css`, os comportamentos interativos são inicializados pelo componente cliente da página, e as imagens estão em `public/`.

## Chat

Copie `.env.example` para `.env.local` e configure:

- `OPENAI_API_KEY`: chave da API OpenAI, usada somente pela rota de servidor `/api/chat`.
- `CECONNECT_SYSTEM_PROMPT`: instruções de sistema usadas pelo assistente. Se não for definida, o sistema usa o prompt padrão do servidor.

O chat exige consentimento para cookies. Cada navegador pode enviar até 50 mensagens por janela de 24 horas; a contagem é mantida em um cookie `HttpOnly`, que expira 24 horas após a primeira mensagem da janela. Apagar os cookies reinicia a contagem. Nunca exponha a chave com o prefixo `NEXT_PUBLIC_` nem publique `.env.local`.

Sem `OPENAI_API_KEY`, a rota retorna um erro de configuração e não envia mensagens ao provedor.
