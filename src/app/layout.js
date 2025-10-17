"use client";

import Head from "next/head";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const SITE_NAME = "SMIT Academy"; // ✅ site name
const SITE_DESCRIPTION =
  "SMIT Academy — Online education portal offering courses, live classes, certifications, and resources for coding, design, and professional development.";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
const TWITTER_HANDLE = "@smitacademy"; // optional
const LOGO_PATH = "/Images/smit-logo.jpg"; // apna logo path

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": SITE_URL,
    "name": SITE_NAME,
    "description": SITE_DESCRIPTION,
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": SITE_URL + LOGO_PATH
      }
    }
  };

  return (
    <html lang="en">
      <Head>
        {/* Basic */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta name="keywords" content="SMIT courses, Saylani, web development, programming, app development, online education" />
        <meta name="author" content={SITE_NAME} />
        <meta name="robots" content="index,follow" />

        {/* Canonical */}
        <link rel="canonical" href={SITE_URL} />

        {/* Favicon (add actual files in /public) */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />

        {/* Title */}
        <title>{SITE_NAME} — Learn. Build. Grow.</title>

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={`${SITE_NAME} — Learn. Build. Grow.`} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={SITE_URL + LOGO_PATH} />
        <meta property="og:image:alt" content={`${SITE_NAME} Logo`} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={TWITTER_HANDLE} />
        <meta name="twitter:creator" content={TWITTER_HANDLE} />
        <meta name="twitter:title" content={`${SITE_NAME} — Learn. Build. Grow.`} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={SITE_URL + LOGO_PATH} />

        {/* Theme color */}
        <meta name="theme-color" content="#000000" />

        {/* Structured data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <body className="inter-font">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
