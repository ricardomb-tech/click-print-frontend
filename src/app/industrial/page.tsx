import { Suspense } from "react";
import { Navbar } from "@/components/ui/organisms/Navbar";
import { Footer } from "@/components/ui/organisms/Footer";
import { CatalogB2B } from "@/features/catalog/components/CatalogB2B";
import { Typography } from "@/components/ui/atoms/Typography";

export const metadata = {
  title: "Soluciones Industriales | Click Print B2B",
  description: "Prototipado rápido y fabricación de piezas técnicas bajo demanda para empresas e ingeniería.",
};

export default function IndustrialPage() {
  return (
    <main className="bg-secondary text-primary min-h-screen">
      <Navbar dark />
      
      <div className="pt-24">
        <section className="py-20 px-6 md:px-12 bg-neutral/5">
          <div className="max-w-screen-2xl mx-auto">
            <Typography variant="small" className="text-primary/60 mb-4">División Industrial</Typography>
            <Typography variant="h1" className="text-5xl md:text-7xl mb-8">PRECISIÓN <br /> SIN LÍMITES</Typography>
            <Typography variant="p" className="max-w-3xl text-neutral/80 text-lg">
              Ofrecemos manufactura aditiva de grado industrial con materiales técnicos certificados. 
              Desde prototipos funcionales hasta series de bajo volumen.
            </Typography>
          </div>
        </section>

        <Suspense fallback={<div className="h-96 flex items-center justify-center text-primary"><Typography variant="small">Cargando servicios B2B...</Typography></div>}>
          <CatalogB2B />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
