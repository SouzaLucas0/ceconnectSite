import { readFileSync } from "node:fs";
import path from "node:path";
import LandingPage from "./landing-page";

function extractRequiredMatch(source: string, pattern: RegExp, label: string): string {
  const value = pattern.exec(source)?.[1];
  if (value === undefined) {
    throw new Error(`Não foi possível carregar ${label} de code.html.`);
  }
  return value;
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

const markup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

export default function Home() {
  return (
    <LandingPage
      markup={markup}
      styles={styles}
      scripts={pageScripts}
    />
  );
}
