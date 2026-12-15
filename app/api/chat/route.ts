import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const CONSENT_COOKIE = "ceconnect_cookie_consent";
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGE_LENGTH = 2_000;
const MAX_TOTAL_MESSAGE_LENGTH = 12_000;

const defaultSystemMessage = `
Você é o assistente virtual da CEConnect. Converse em português brasileiro de forma natural, cordial e objetiva, adaptando o tom ao usuário. Use o contexto da conversa, evite respostas mecânicas e faça no máximo uma pergunta de esclarecimento por vez.

Não invente informações sobre produtos, preços, prazos ou capacidades. Se não souber algo, diga isso com clareza e ofereça encaminhar a questão à equipe. Não prometa ações que não pode executar.

Seja transparente: nunca afirme nem sugira que é humano ou que tem experiências pessoais. Se perguntarem, informe com naturalidade que você é um assistente virtual da CEConnect. Prefira respostas concisas; use listas ou emojis somente quando forem úteis ou solicitados.
`.trim();
const systemMessage = process.env.CECONNECT_SYSTEM_PROMPT?.trim() || defaultSystemMessage;

class RequestBodyError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function readJsonBody(request: NextRequest): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError("Corpo da requisição ausente.", 400);

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RequestBodyError("Mensagem muito grande.", 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return JSON.parse(new TextDecoder().decode(body)) as unknown;
  } catch {
    throw new RequestBodyError("JSON inválido.", 400);
  }
}

function getMessages(body: unknown) {
  if (!body || typeof body !== "object" || !("messages" in body) || !Array.isArray(body.messages)) {
    return null;
  }

  const messages = body.messages
    .filter(
      (message): message is { role: "user" | "assistant"; content: string } =>
        Boolean(message) &&
        typeof message === "object" &&
        "role" in message &&
        (message.role === "user" || message.role === "assistant") &&
        "content" in message &&
        typeof message.content === "string",
    )
    .slice(-12);

  if (
    messages.length === 0 ||
    messages[messages.length - 1].role !== "user" ||
    messages.some((message) => message.content.length > MAX_MESSAGE_LENGTH) ||
    messages.reduce((total, message) => total + message.content.length, 0) > MAX_TOTAL_MESSAGE_LENGTH
  ) {
    return null;
  }

  return messages;
}

export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Origem da requisição não permitida." }, { status: 403 });
  }

  if (request.cookies.get(CONSENT_COOKIE)?.value !== "accepted") {
    return NextResponse.json({ error: "Aceite os cookies para usar o chat." }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type inválido." }, { status: 415 });
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    const status = error instanceof RequestBodyError ? error.status : 400;
    const message = error instanceof RequestBodyError ? error.message : "Não foi possível ler a mensagem.";
    return NextResponse.json({ error: message }, { status });
  }

  const messages = getMessages(body);
  if (!messages) {
    return NextResponse.json({ error: "As mensagens estão vazias ou excedem os limites permitidos." }, { status: 400 });
  }

  const openAiApiKey = process.env.OPENAI_API_KEY;
  if (!openAiApiKey) {
    return NextResponse.json({ error: "O serviço de chat não está configurado." }, { status: 503 });
  }

  let openAiResponse: Response;
  try {
    openAiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openAiApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: systemMessage }, ...messages],
        max_tokens: 400,
        temperature: 0.7,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    console.error("Falha ao chamar o provedor do chat.", error);
    return NextResponse.json(
      { error: "Não foi possível conectar ao assistente. Tente novamente mais tarde." },
      { status: 502 },
    );
  }

  if (!openAiResponse.ok) {
    console.error("O provedor do chat retornou HTTP", openAiResponse.status);
    return NextResponse.json({ error: "O assistente está temporariamente indisponível." }, { status: 502 });
  }

  let result: { choices?: Array<{ message?: { content?: string } }> };
  try {
    result = (await openAiResponse.json()) as { choices?: Array<{ message?: { content?: string } }> };
  } catch (error) {
    console.error("Não foi possível ler a resposta do provedor do chat.", error);
    return NextResponse.json({ error: "O assistente não retornou uma resposta válida." }, { status: 502 });
  }

  const reply = result.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) {
    console.error("O provedor do chat retornou uma resposta vazia ou inválida.");
    return NextResponse.json({ error: "O assistente não retornou uma resposta válida." }, { status: 502 });
  }

  return NextResponse.json({ reply });
}
