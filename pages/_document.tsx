import { Html, Head, Main, NextScript } from "next/document";

/* Page ka bahari dhancha. translate="no" + notranslate: Chrome/Google Translate page ko English mein
   badalne ki koshish nahi karega, sabko Hindi hi dikhegi. */
export default function Document() {
  return (
    <Html lang="hi-IN" translate="no" className="notranslate">
      <Head>
        <meta name="google" content="notranslate" />
        <meta name="theme-color" content="#260810" />
        <meta name="description" content="सौम्या और अमन के शुभ विवाह का निमंत्रण: 19 से 22 फ़रवरी 2027, द रोज़ पैलेस, जयपुर" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <body translate="no" className="intro-on">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
