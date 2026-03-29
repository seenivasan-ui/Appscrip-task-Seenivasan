import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Discover Our Products – Appscrip Store',
    description:
      'Shop the latest fashion accessories, bags, and more. Explore our curated product listing with top brands and trending styles.',
    url: 'https://appscrip-task-seenivasan.netlify.app',
  };

  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="Shop the latest fashion accessories, bags, and more. Explore our curated product listing with top brands and trending styles." />
        <meta name="keywords" content="fashion, bags, accessories, online store, appscrip" />
        <meta name="author" content="Seenivasan A" />

        {/* Open Graph */}
        <meta property="og:title" content="Discover Our Products – Appscrip Store" />
        <meta property="og:description" content="Shop the latest fashion accessories, bags, and trending styles." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://appscrip-task-seenivasan.netlify.app" />

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Italiana&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
