import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import ConsentBanner from "@/components/ConsentBanner";
import SmoothScroll from "@/components/SmoothScroll";
import { brand } from "@/lib/data";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arch-labs.studio"),
  title: {
    default: "Arch Labs — Connect. Create. Conquer.",
    template: "%s | Arch Labs",
  },
  description:
    "Arch Labs is a specialized software studio led by Arvind Narwani. We build high-performance web products, grow brands with SEO, and deliver precise data annotation for AI teams.",
  keywords: [
    "Arch Labs",
    "Arvind Narwani",
    "web development agency",
    "SEO agency",
    "data annotation services",
    "software house Karachi",
    "Next.js development",
    "full-stack development",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arch Labs — Connect. Create. Conquer.",
    description:
      "A specialized software studio building web products, driving organic growth, and powering AI with precise data annotation.",
    url: "https://arch-labs.studio",
    siteName: "Arch Labs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arch Labs — Connect. Create. Conquer.",
    description:
      "A specialized software studio building web products, driving organic growth, and powering AI with precise data annotation.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/arch-logo.jpg", apple: "/arch-logo.jpg" },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://arch-labs.studio/#organization",
      name: brand.name,
      url: "https://arch-labs.studio",
      logo: "https://arch-labs.studio/arch-logo.jpg",
      description:
        "Arch Labs is a specialized software studio building high-performance web products, driving SEO growth, and delivering precise data annotation for AI teams.",
      email: brand.email,
      telephone: brand.phone,
      founder: {
        "@type": "Person",
        name: brand.owner,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      sameAs: [
        brand.socials.github,
        brand.socials.linkedin,
        brand.socials.twitter,
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: brand.email,
          telephone: brand.phone,
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://arch-labs.studio/#website",
      url: "https://arch-labs.studio",
      name: brand.name,
      description:
        "A specialized software studio building web products, driving organic growth, and powering AI with precise data annotation.",
      publisher: { "@id": "https://arch-labs.studio/#organization" },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="grain antialiased">
        <JsonLd data={siteSchema} />
        <SmoothScroll />
        {children}
        <ConsentBanner />
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? (
          <script defer data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN} src="https://plausible.io/js/script.js"></script>
        ) : null}
      </body>
    </html>
  );
}
