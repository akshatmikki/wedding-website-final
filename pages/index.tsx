import Head from "next/head";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import WeddingMarkup from "@/components/WeddingMarkup";
import { WEDDING } from "@/lib/config.js";

/* Yeh page poora static HTML hai: browser mein React/Next ka JavaScript nahi jaata
   (unstable_runtimeJS: false). Sirf hamara chhota script (/js/main.js) chalta hai.
   Isse mobile pe page bahut jaldi khulta hai (Lighthouse 90+). */
export const config = { unstable_runtimeJS: false };

export async function getStaticProps() {
  let v = "dev";
  try { v = JSON.parse(readFileSync(join(process.cwd(), "public/js/version.json"), "utf8")).v; } catch {}
  return { props: { v } };
}

export default function Home({ v }: { v: string }) {
  return (
    <>
      <Head>
        <title>{WEDDING.meta.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <WeddingMarkup />
      <script type="module" src={`/js/main.js?v=${v}`} />
    </>
  );
}
