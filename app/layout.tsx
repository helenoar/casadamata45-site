import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";

import { LodgingBusinessJsonLd } from "@/components/schema/LodgingBusinessJsonLd";
import { DEFAULT_DESCRIPTION, SITE_URL } from "@/lib/seo";

import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Casa da Mata 45", template: "%s | Casa da Mata 45" },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Casa da Mata 45",
    title: "Casa da Mata 45",
    description: DEFAULT_DESCRIPTION,
    url: "/",
    images: [
      {
        url: "/images/varanda-rede.jpg",
        width: 2400,
        height: 1600,
        alt: "Rede na varanda da Casa da Mata 45, em meio à Mata Atlântica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa da Mata 45",
    description: DEFAULT_DESCRIPTION,
    images: ["/images/varanda-rede.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#14170e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <LodgingBusinessJsonLd />
      </head>
      <body className={jost.variable}>{children}</body>
    </html>
  );
}
