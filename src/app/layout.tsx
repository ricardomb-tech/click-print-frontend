import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clickprint.tech"),
  title: "Click Print | Manufactura Digital Bajo Demanda",
  description:
    "Impresión 3D personalizada. Productos terminados y servicio técnico B2B. Cotización instantánea para archivos STL.",
  keywords: [
    "impresión 3D",
    "manufactura digital",
    "STL",
    "prototipado",
    "personalizado",
    "España",
  ],
  openGraph: {
    images: ["/og-clickprint.png"],
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="selection:bg-secondary selection:text-primary">
      <body className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
