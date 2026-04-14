import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Grupo COSIAM | Soluciones Industriales Gastronómicas",
    template: "%s | Grupo COSIAM"
  },
  description: "Maximizamos la vida útil de tus equipos y reducimos los costos de operación mediante un enfoque predictivo y tecnología de vanguardia en servicios industriales gastronómicos.",
  keywords: ["mantenimiento industrial", "cocinas industriales", "refrigeración", "extracción", "Grupo COSIAM", "servicios gastronómicos"],
  authors: [{ name: "Grupo COSIAM" }],
  creator: "Grupo COSIAM",
  publisher: "Grupo COSIAM",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://grupocosiam.com",
    siteName: "Grupo COSIAM",
    title: "Grupo COSIAM | Soluciones Industriales Gastronómicas",
    description: "Servicios especializados de mantenimiento preventivo y correctivo para la industria gastronómica.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Grupo COSIAM - Servicios Industriales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grupo COSIAM | Soluciones Industriales Gastronómicas",
    description: "Expertos en mantenimiento y equipamiento de cocinas industriales.",
    images: ["/images/og-image.jpg"],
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

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ElevenLabsAgent } from "@/components/ElevenLabsAgent";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased text-slate-900 bg-white dark:text-slate-100 dark:bg-background-dark">
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
        <ElevenLabsAgent />
      </body>
    </html>
  );
}
