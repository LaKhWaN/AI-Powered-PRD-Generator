import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI PRD Generator - Smart Product Requirements Document Generator",
  description:
    "Generate professional Product Requirements Documents (PRDs) with AI. Create small, mid, or large PRDs with smart AI technology. Save time on product documentation.",
  keywords: [
    "PRD Generator",
    "Product Requirements Document",
    "AI Document Generator",
    "Product Management",
    "Documentation Tool",
    "Project Planning",
    "Product Development",
  ],
  authors: [{ name: "AI PRD Generator" }],
  creator: "AI PRD Generator",
  publisher: "AI PRD Generator",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI PRD Generator - Smart Product Requirements Document Generator",
    description:
      "Generate professional Product Requirements Documents (PRDs) with AI. Create small, mid, or large PRDs with smart AI technology.",
    url: "/",
    siteName: "AI PRD Generator",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI PRD Generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI PRD Generator - Smart Product Requirements Document Generator",
    description:
      "Generate professional Product Requirements Documents (PRDs) with AI. Create small, mid, or large PRDs with smart AI technology.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased bg-dark-950 text-gray-100">
        <main className="min-h-screen">{children}</main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "AI PRD Generator",
              description: "Smart AI Product Requirements Document Generator",
              url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
              applicationCategory: "BusinessApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
