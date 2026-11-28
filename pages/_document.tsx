import { Html, Head, Main, NextScript } from "next/document";
import { WEDDING } from "@/lib/config.js";

/* Page ka bahari dhancha. translate="no" + notranslate: Chrome/Google Translate page ko English mein
   badalne ki koshish nahi karega, sabko Hindi hi dikhegi. */
export default function Document() {
  return (
    <Html lang="hi-IN" translate="no" className="notranslate">
      <Head>
        <meta name="google" content="notranslate" />
        <meta name="theme-color" content="#260810" />
        <meta name="description" content={WEDDING.meta.description} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <body translate="no" className="intro-on">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
