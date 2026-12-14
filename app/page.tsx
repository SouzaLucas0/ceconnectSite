import { readFileSync } from "node:fs";
import path from "node:path";
import LandingPage from "./landing-page";

const source = readFileSync(path.join(process.cwd(), "code.html"), "utf8");
const body = source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];
const styles = source.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i)?.[1];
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

if (!body || !styles) {
  throw new Error("Não foi possível carregar o conteúdo original da página em code.html.");
}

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
