import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Font Imports */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Outfit:wght@500;700&display=swap" rel="stylesheet" />
      </Head>
      <body className="font-body text-base text-primary bg-white">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
