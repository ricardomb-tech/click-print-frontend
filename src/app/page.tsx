import { Suspense } from "react";
import { Navbar } from "@/components/ui/organisms/Navbar";
import { Footer } from "@/components/ui/organisms/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CatalogSection } from "@/features/catalog/components/CatalogSection";
import { CatalogB2B } from "@/features/catalog/components/CatalogB2B";
import { QuoteTool } from "@/features/quote/components/QuoteTool";
import { WhyClickPrint } from "@/components/sections/WhyClickPrint";
import { Gallery } from "@/components/sections/Gallery";
import { Typography } from "@/components/ui/atoms/Typography";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Click Print | Manufactura Aditiva Bajo Demanda",
  description: "La plataforma líder en impresión 3D distribuida. Catálogo de objetos de diseño y servicios de prototipado industrial B2B.",
  keywords: ["impresión 3d", "manufactura aditiva", "stl", "prototipado rápido", "diseño industrial"],
  openGraph: {
    title: "Click Print | Revolucionando la Manufactura",
    description: "Fabrica tus ideas con un clic. Calidad industrial, entrega local.",
    images: ["/og-image.jpg"],
  }
};

export default function Home() {
  return (
    <main className="relative bg-primary overflow-x-hidden">
      <Navbar />
      
      <Hero />
      
      <Suspense fallback={<SectionLoader title="Cargando Cómo Funciona..." />}>
        <HowItWorks />
      </Suspense>

      {/* B2C Preview Section */}
      <section className="bg-surface/30">
        <Suspense fallback={<SectionLoader title="Cargando Catálogo..." />}>
          <CatalogSection />
        </Suspense>
      </section>

      <WhyClickPrint />

      {/* B2B Preview Section */}
      <div className="bg-secondary">
        <Suspense fallback={<SectionLoader title="Cargando Servicios B2B..." />}>
          <CatalogB2B />
        </Suspense>
      </div>

      <Suspense fallback={<SectionLoader title="Cargando Cotizador..." />}>
        <QuoteTool />
      </Suspense>

      <Suspense fallback={<SectionLoader title="Cargando Galería..." />}>
        <Gallery />
      </Suspense>

      <Footer />
    </main>
  );
}

function SectionLoader({ title }: { title: string }) {
  return (
    <div className="w-full py-32 flex items-center justify-center bg-primary border-t border-secondary/5">
      <div className="flex flex-col items-center gap-6">
        <div className="w-10 h-10 border-2 border-secondary border-t-transparent animate-spin rounded-full" />
        <Typography variant="small" className="animate-pulse font-black tracking-[0.3em]">{title}</Typography>
      </div>
    </div>
  );
}
