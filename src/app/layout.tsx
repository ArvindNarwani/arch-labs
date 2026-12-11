import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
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
  metadataBase: new URL("https://archlabs.studio"),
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
    "software house",
    "Next.js development",
    "full-stack development",
  ],
  openGraph: {
    title: "Arch Labs — Connect. Create. Conquer.",
    description:
      "A specialized software studio building web products, driving organic growth, and powering AI with precise data annotation.",
    url: "https://archlabs.studio",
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
  icons: { icon: "/arch-logo.jpg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}


