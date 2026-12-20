import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://xv-maria-jose-psi.vercel.app"),
  title: "María José Meza Solís — Mis XV Años",
  description:
    "16 de Enero, 2027 · San Mateo Ayecac, Tlaxcala. Te esperamos para celebrar juntos.",
  openGraph: {
    type: "website",
    url: "https://xv-maria-jose-psi.vercel.app",
    locale: "es_MX",
    title: "María José — Mis XV Años",
    description:
      "16 de Enero, 2027 · San Mateo Ayecac, Tlaxcala. Te esperamos para celebrar juntos.",
    images: [
      {
        url: "https://xv-maria-jose-psi.vercel.app/brand/og-share.jpg",
        secureUrl: "https://xv-maria-jose-psi.vercel.app/brand/og-share.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Invitación XV Años de María José",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "María José — Mis XV Años",
    description:
      "16 de Enero, 2027 · San Mateo Ayecac, Tlaxcala. Te esperamos para celebrar juntos.",
    images: [
      {
        url: "https://xv-maria-jose-psi.vercel.app/brand/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Invitación XV Años de María José",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F4EC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorantGaramond.variable} ${jost.variable} h-full`}
    >
      <body className="min-h-full bg-champagne font-sans text-ebony antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
