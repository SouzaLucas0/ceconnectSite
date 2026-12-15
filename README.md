# CEConnect

Landing page migrada para Next.js com App Router e Tailwind CSS compilado localmente.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para gerar e executar a versão de produção, use `npm run build` e `npm start`.

O conteúdo e os scripts da página continuam em `code.html`; o Next.js carrega o HTML na rota inicial e compila os estilos com a configuração em `tailwind.config.js`.

## Chat

Copie `.env.example` para `.env.local` e configure:

- `OPENAI_API_KEY`: chave da API OpenAI, usada somente pela rota de servidor `/api/chat`.
- `CECONNECT_SYSTEM_PROMPT`: instruções de sistema usadas pelo assistente. Se não for definida, o sistema usa o prompt padrão do servidor.

O chat exige consentimento para cookies. Não há limite de mensagens implementado no servidor. Nunca exponha a chave com o prefixo `NEXT_PUBLIC_` nem publique `.env.local`.

Sem `OPENAI_API_KEY`, a rota retorna um erro de configuração e não envia mensagens ao provedor.
