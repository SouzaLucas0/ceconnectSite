# CEConnect

Landing page migrada para Next.js com App Router e Tailwind CSS compilado localmente.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para gerar e executar a versão de produção, use `npm run build` e `npm start`.

O conteúdo e os scripts da página continuam em `code.html`; o Next.js carrega o HTML na rota inicial e compila os estilos com a configuração em `tailwind.config.js`.

## Chat com proteção contra abuso

Copie `.env.example` para `.env.local` e configure:

- `OPENAI_API_KEY`: chave usada somente pela rota de servidor `/api/chat`.
- `CHAT_COOKIE_SECRET`: segredo aleatório com pelo menos 32 caracteres para assinar o cookie de uso.
- `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`: credenciais do Redis compartilhado usado pelos limitadores distribuídos.

O chat exige consentimento para cookies, limita cada navegador a 50 mensagens por período de 24 horas e aplica limites por IP, navegador e globalmente. O limite de uso é guardado em cookie `HttpOnly`, assinado pelo servidor; o Redis mantém o contador autoritativo e os rate limits para que o limite não dependa de uma única instância do Next.js. O limite global é de 120 mensagens por hora e 500 por dia. Configure o proxy da hospedagem para fornecer um `x-forwarded-for` confiável.

Sem as variáveis do OpenAI e Upstash, a rota falha fechada e não envia mensagens para um provedor de IA. Nunca exponha essas credenciais com o prefixo `NEXT_PUBLIC_` nem publique `.env.local`.
