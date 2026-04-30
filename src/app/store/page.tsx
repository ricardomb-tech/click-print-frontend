import { Suspense } from "react";
import { Navbar } from "@/components/ui/organisms/Navbar";
import { Footer } from "@/components/ui/organisms/Footer";
import { CatalogSection } from "@/features/catalog/components/CatalogSection";
import { Typography } from "@/components/ui/atoms/Typography";

export const metadata = {
  title: "Tienda Digital | Click Print",
  description: "Explora nuestro catálogo de objetos digitales personalizables: lámparas, organizadores y accesorios de diseño.",
};

export default function StorePage() {
  return (
    <main className="bg-primary min-h-screen">
      <Navbar />
      
      <div className="pt-24">
        <section className="py-12 px-6 md:px-12 border-b border-border">
          <div className="max-w-screen-2xl mx-auto">
            <Typography variant="hero" className="text-4xl md:text-6xl mb-4">TIENDA DIGITAL</Typography>
            <Typography variant="p" className="max-w-2xl">
              Objetos diseñados para ser fabricados bajo demanda. Selecciona, personaliza y recibe en casa.
            </Typography>
          </div>
        </section>

        <Suspense fallback={<div className="h-screen flex items-center justify-center"><Typography variant="small">Cargando catálogo...</Typography></div>}>
          <CatalogSection />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
