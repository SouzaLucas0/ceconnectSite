import { readFileSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import LandingPage from "./landing-page";
import type { LandingElement, LandingSections } from "./components/landing-sections";

type ParsedElement = LandingElement & { tagName: string };

function extractRequiredMatch(source: string, pattern: RegExp, label: string): string {
  const value = pattern.exec(source)?.[1];
  if (value === undefined) {
    throw new Error(`Não foi possível carregar ${label} de code.html.`);
  }
  return value;
}

function splitTopLevelElements(markup: string): ParsedElement[] {
  const elements: ParsedElement[] = [];
  const tokens = /<!--[\s\S]*?-->|<![^>]*>|<\/?([a-z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
  const voidElements = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ]);
  const stack: string[] = [];
  let openingTag = "";
  let openingTagEnd = -1;

  const addElement = (innerEnd: number) => {
    const attribute = (name: string) => {
      const match = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(openingTag);
      return match?.[1] ?? match?.[2] ?? match?.[3];
    };
    const styleText = attribute("style");
    const style = styleText
      ? Object.fromEntries(
          styleText
            .split(";")
            .map((declaration) => declaration.trim())
            .filter(Boolean)
            .map((declaration) => {
              const separator = declaration.indexOf(":");
              const property = declaration.slice(0, separator).trim();
              const value = declaration.slice(separator + 1).trim();
              const key = property.startsWith("--")
                ? property
                : property.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
              return [key, value];
            }),
        ) as CSSProperties
      : undefined;

    const tagName = /^<([a-z][\w:-]*)\b/i.exec(openingTag)?.[1]?.toLowerCase();
    if (!tagName) throw new Error("Não foi possível identificar um elemento de code.html.");

    elements.push({
      tagName,
      id: attribute("id"),
      className: attribute("class"),
      style,
      content: markup.slice(openingTagEnd, innerEnd),
    });
    openingTag = "";
    openingTagEnd = -1;
  };

  for (const token of markup.matchAll(tokens)) {
    const value = token[0];
    const tagName = token[1]?.toLowerCase();
    if (!tagName) continue;

    if (value.startsWith("</")) {
      if (stack.length === 0) continue;
      stack.pop();
      if (stack.length === 0) addElement(token.index!);
      continue;
    }

    if (stack.length === 0) {
      openingTag = value;
      openingTagEnd = token.index! + value.length;
    }

    if (voidElements.has(tagName) || value.endsWith("/>")) {
      if (stack.length === 0) addElement(token.index! + value.length);
    } else {
      stack.push(tagName);
    }
  }

  if (stack.length > 0) {
    throw new Error("Não foi possível separar as seções de code.html.");
  }

  return elements;
}

function requireElement(elements: ParsedElement[], tagName: string, id?: string) {
  const element = elements.find((candidate) => {
    return candidate.tagName === tagName && (!id || candidate.id === id);
  });
  if (!element) throw new Error(`Não foi possível carregar ${id ?? tagName} de code.html.`);
  return element;
}

const source = readFileSync(path.join(process.cwd(), "code.html"), "utf8");
const body = extractRequiredMatch(source, /<body\b[^>]*>([\s\S]*?)<\/body>/i, "o conteúdo da página");
const styles = extractRequiredMatch(source, /<style\b[^>]*>([\s\S]*?)<\/style>/i, "os estilos");
const scripts = Array.from(
  source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi),
  ([, attributes, content]) => ({ attributes, content }),
);
const pageScripts = scripts
  .filter(
    ({ attributes, content }) =>
      !/\bsrc=/i.test(attributes) &&
      !/id=["']tailwind-config["']/i.test(attributes) &&
      content.trim(),
  )
  .map(({ content }) => content);

const bodyMarkup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
const bodyElements = splitTopLevelElements(bodyMarkup);
const pageContainer = bodyElements.find((element) => {
  if (element.tagName !== "div") return false;
  const children = splitTopLevelElements(element.content);
  return ["header", "main", "footer"].every((tagName) =>
    children.some((child) => child.tagName === tagName),
  );
});
if (!pageContainer) throw new Error("Não foi possível carregar o contêiner principal de code.html.");

const pageElements = splitTopLevelElements(pageContainer.content);
const header = requireElement(pageElements, "header");
const main = requireElement(pageElements, "main");
const footer = requireElement(pageElements, "footer", "contato");
const sectionElements = splitTopLevelElements(main.content);
const hero = sectionElements.find((element) => !element.id);
if (!hero) throw new Error("Não foi possível carregar a seção principal de code.html.");

const sections: LandingSections = {
  hero,
  resources: requireElement(sectionElements, "section", "recursos"),
  qualities: requireElement(sectionElements, "section", "qualidades"),
  demoCta: requireElement(sectionElements, "section", "cta-demo"),
  aiAgents: requireElement(sectionElements, "section", "agentes-ia"),
  simulation: requireElement(sectionElements, "section", "simulacao"),
  automation: requireElement(sectionElements, "section", "automacao"),
  monitoring: requireElement(sectionElements, "section", "gestao-monitoramento"),
  testimonials: requireElement(sectionElements, "section", "depoimentos"),
  pricing: requireElement(sectionElements, "section", "planos"),
  faq: requireElement(sectionElements, "section", "duvidas"),
};

export default function Home() {
  return (
    <LandingPage
      header={header}
      main={main}
      sections={sections}
      footer={footer}
      styles={styles}
      scripts={pageScripts}
    />
  );
}
