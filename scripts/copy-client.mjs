/* lib/ ki browser wali files ko public/js/ mein copy karta hai (native ES modules, koi framework JS nahi).
   "npm run dev" aur "npm run build" se pehle apne aap chalta hai. */
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";

const files = ["main", "initWedding", "config", "content", "toran", "petals"];   // sirf browser mein import hone wali
mkdirSync("public/js", { recursive: true });
const v = Date.now().toString(36);              // cache-busting version
for (const f of files) {
  // imports ko versioned URL pe point karo, taaki naya deploy hote hi browser nayi file le
  const src = readFileSync(`lib/${f}.js`, "utf8").replace(/from "\.\/([A-Za-z]+)\.js"/g, `from "./$1.js?v=${v}"`);
  writeFileSync(`public/js/${f}.js`, src);
}
// files: index.tsx inhe <link rel="modulepreload"> se ek saath mangwata hai (import ki seedhi nahi banti)
writeFileSync("public/js/version.json", JSON.stringify({ v, files }));
console.log(`client JS copied to public/js (v=${v})`);
