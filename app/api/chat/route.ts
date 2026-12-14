import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const DAILY_MESSAGE_LIMIT = 50;
const DAILY_WINDOW_SECONDS = 24 * 60 * 60;
const USAGE_COOKIE = "ce_chat_usage";
const CONSENT_COOKIE = "ceconnect_cookie_consent";
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGE_LENGTH = 2_000;
const MAX_TOTAL_MESSAGE_LENGTH = 12_000;

const systemMessage =
  "Você é o assistente virtual da Ecocentauro Sistemas / CEConnect CRM. Responda em português do Brasil de forma simpática, objetiva e natural, como em um atendimento de WhatsApp.";

let services:
  | {
      redis: Redis;
      perIp: Ratelimit;
      perClient: Ratelimit;
      globalHourly: Ratelimit;
      globalDaily: Ratelimit;
    }
  | undefined;

class RequestBodyError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

function getServices() {
  if (services) return services;

  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (!UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) {
    throw new Error("As credenciais do Upstash Redis não estão configuradas.");
  }

  const redis = new Redis({
    url: UPSTASH_REDIS_REST_URL,
    token: UPSTASH_REDIS_REST_TOKEN,
  });

  services = {
    redis,
    perIp: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "1 m"),
      analytics: false,
      prefix: "ceconnect:chat:ip",
    }),
    perClient: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "1 m"),
      analytics: false,
      prefix: "ceconnect:chat:client",
    }),
    globalHourly: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(120, "1 h"),
      analytics: false,
      prefix: "ceconnect:chat:global-hour",
    }),
    globalDaily: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(500, "1 d"),
      analytics: false,
      prefix: "ceconnect:chat:global-day",
    }),
  };

  return services;
}

function getCookieSecret() {
  const secret = process.env.CHAT_COOKIE_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("CHAT_COOKIE_SECRET precisa ter pelo menos 32 caracteres.");
  }
  return secret;
}

function signUsageCookie(id: string, count: number) {
  const expires = Math.floor(Date.now() / 1_000) + DAILY_WINDOW_SECONDS;
  const payload = `${id}.${count}.${expires}`;
  const signature = createHmac("sha256", getCookieSecret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

function readUsageCookie(request: NextRequest) {
  const value = request.cookies.get(USAGE_COOKIE)?.value;
  if (value) {
    const [id, countValue, expiresValue, signature] = value.split(".");
    const count = Number(countValue);
    const expires = Number(expiresValue);
    if (
      id &&
      /^[A-Za-z0-9_-]{32,}$/.test(id) &&
      Number.isInteger(count) &&
      count >= 0 &&
      Number.isInteger(expires) &&
      expires > Math.floor(Date.now() / 1_000) &&
      signature
    ) {
      const payload = `${id}.${count}.${expires}`;
      const expected = createHmac("sha256", getCookieSecret()).update(payload).digest();
      let actual: Buffer;
      try {
        actual = Buffer.from(signature, "base64url");
      } catch {
        actual = Buffer.alloc(0);
      }
      if (actual.length === expected.length && timingSafeEqual(actual, expected)) {
        return { id, count };
      }
    }
  }

  return { id: randomBytes(32).toString("base64url"), count: 0 };
}

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedAddresses = forwardedFor?.split(",").map((address) => address.trim());
  const candidate = forwardedAddresses?.[forwardedAddresses.length - 1];
  if (candidate && isIP(candidate)) return candidate;

  if (process.env.NODE_ENV !== "production") return "local-development";
  return null;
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

function jsonResponse(
  body: Record<string, string | number>,
  status: number,
  usageCookie: string,
  retryAfter?: number,
) {
  const response = NextResponse.json(body, { status });
  response.cookies.set(USAGE_COOKIE, usageCookie, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: DAILY_WINDOW_SECONDS,
  });
  if (retryAfter) response.headers.set("Retry-After", String(retryAfter));
  return response;
}

const incrementUsageScript = `
local count = tonumber(redis.call("GET", KEYS[1]) or "0")
local limit = tonumber(ARGV[1])
if count >= limit then
  return {count, 0}
end
count = redis.call("INCR", KEYS[1])
if count == 1 then
  redis.call("EXPIRE", KEYS[1], tonumber(ARGV[2]))
end
return {count, 1}
`;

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

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: "O serviço de chat não está configurado." }, { status: 503 });
  }

  const clientIp = getClientIp(request);
  if (!clientIp) {
    return NextResponse.json({ error: "Não foi possível validar a origem da conexão." }, { status: 503 });
  }

  try {
    getCookieSecret();
    const client = readUsageCookie(request);
    const limits = getServices();
    const checks = await Promise.all([
      limits.perIp.limit(clientIp),
      limits.perClient.limit(client.id),
      limits.globalHourly.limit("all"),
      limits.globalDaily.limit("all"),
    ]);
    const rejected = checks.find((check) => !check.success);
    if (rejected) {
      const retryAfter = Math.max(1, Math.ceil((rejected.reset - Date.now()) / 1_000));
      return jsonResponse(
        { error: "Muitas mensagens em pouco tempo. Aguarde antes de tentar novamente.", usageCount: client.count },
        429,
        signUsageCookie(client.id, client.count),
        retryAfter,
      );
    }

    const usageResult: unknown = await limits.redis.eval(
      incrementUsageScript,
      [`ceconnect:chat:usage:${client.id}`],
      [String(DAILY_MESSAGE_LIMIT), String(DAILY_WINDOW_SECONDS)],
    );
    if (
      !Array.isArray(usageResult) ||
      typeof usageResult[0] !== "number" ||
      !Number.isInteger(usageResult[0]) ||
      usageResult[0] < 0 ||
      typeof usageResult[1] !== "number" ||
      (usageResult[1] !== 0 && usageResult[1] !== 1)
    ) {
      throw new Error("O contador diário do chat retornou um valor inválido.");
    }

    const [usageCount, allowed] = usageResult;
    if (allowed === 0) {
      return jsonResponse(
        { error: "Você atingiu o limite de 50 mensagens nas últimas 24 horas.", usageCount },
        429,
        signUsageCookie(client.id, usageCount),
        DAILY_WINDOW_SECONDS,
      );
    }

    let openAiResponse: Response;
    try {
      openAiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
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
      return jsonResponse(
        { error: "Não foi possível conectar ao assistente. Tente novamente mais tarde.", usageCount },
        502,
        signUsageCookie(client.id, usageCount),
      );
    }

    if (!openAiResponse.ok) {
      console.error("O provedor do chat retornou HTTP", openAiResponse.status);
      return jsonResponse(
        { error: "O assistente está temporariamente indisponível.", usageCount },
        502,
        signUsageCookie(client.id, usageCount),
      );
    }

    const result = (await openAiResponse.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = result.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      console.error("O provedor do chat retornou uma resposta vazia ou inválida.");
      return jsonResponse(
        { error: "O assistente não retornou uma resposta válida.", usageCount },
        502,
        signUsageCookie(client.id, usageCount),
      );
    }

    return jsonResponse(
      { reply, usageCount, limit: DAILY_MESSAGE_LIMIT },
      200,
      signUsageCookie(client.id, usageCount),
    );
  } catch (error) {
    console.error("A proteção do chat não pôde ser aplicada.", error);
    return NextResponse.json({ error: "O serviço de chat está temporariamente indisponível." }, { status: 503 });
  }
}
