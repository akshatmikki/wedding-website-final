import Head from "next/head";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import WeddingMarkup from "@/components/WeddingMarkup";
import { WEDDING } from "@/lib/config.js";

/* Yeh page poora static HTML hai: browser mein React/Next ka JavaScript nahi jaata
   (unstable_runtimeJS: false). Sirf hamara chhota script (/js/main.js) chalta hai.
   Isse mobile pe page bahut jaldi khulta hai (Lighthouse 90+). */
export const config = { unstable_runtimeJS: false };

/* Pehli screen (darwaze) par dikhne wale fonts: Tiro Devanagari (naam, shloka) aur Hind 500 (button).
   Preload se CSS padhne se pehle hi download shuru ho jaata hai. */
const PRELOAD_FONTS = ["/fonts/5eebecae2874b12c-s.woff2", "/fonts/773633c9c4496f29-s.woff2"];

export async function getStaticProps() {
  let v = "dev", files: string[] = ["main"];
  try {
    const j = JSON.parse(readFileSync(join(process.cwd(), "public/js/version.json"), "utf8"));
    v = j.v; if (Array.isArray(j.files)) files = j.files;
  } catch {}
  return { props: { v, files } };
}

export default function Home({ v, files }: { v: string; files: string[] }) {
  return (
    <>
      <Head>
        <title>{WEDDING.meta.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {PRELOAD_FONTS.map(f => <link key={f} rel="preload" href={f} as="font" type="font/woff2" crossOrigin="anonymous" />)}
        {/* Saari JS files ek saath (main -> initWedding -> config... ki seedhi ka intezaar nahi) */}
        {files.map(f => <link key={f} rel="modulepreload" href={`/js/${f}.js?v=${v}`} />)}
      </Head>
      <WeddingMarkup />
      <script type="module" src={`/js/main.js?v=${v}`} />
    </>
  );
}
