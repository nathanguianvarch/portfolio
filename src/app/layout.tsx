import { Providers } from "@/components/providers";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

// One family at every size - the Apple/Klack approach. Inter's variable
// weight axis covers everything from 400 body to 800 display.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = site.url;

const title = "Nathan Guianvarc'h | Full-Stack Software Engineer in Brest";
const description =
  "Nathan Guianvarc'h is a full-stack software engineer based in Brest, France, available for freelance work. React, Next.js, React Native, Node.js and Supabase, from the database schema to the last frame of an animation.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      url: siteUrl,
      jobTitle: "Full-Stack Software Engineer",
      email: `mailto:${site.email}`,
      image: `${siteUrl}/images/logo.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brest",
        addressCountry: "FR",
      },
      worksFor: { "@type": "Organization", name: "Crédit Mutuel Arkéa" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "CESI" },
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "React Native",
        "Node.js",
        "Supabase",
        "PostgreSQL",
      ],
      sameAs: [site.socials.github, site.socials.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Nathan Guianvarc'h",
  },
  description,
  keywords: [
    "Nathan Guianvarc'h",
    "full-stack developer",
    "freelance developer Brest",
    "software engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Brest",
    "portfolio",
  ],
  authors: [{ name: "Nathan Guianvarc'h", url: siteUrl }],
  creator: "Nathan Guianvarc'h",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Nathan Guianvarc'h",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf3e7" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="grain flex min-h-full flex-col">
        {/* Entry animations render their first frame server-side, so without
            JS the page would ship invisible. Reveal everything instead. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
