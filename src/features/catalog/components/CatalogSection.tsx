import { getProducts } from "../catalogService";
import { ProductCard3D } from "./ProductCard3D";
import { Suspense } from "react";
import { SectionHeader } from "@/components/ui/molecules/SectionHeader";

export async function CatalogSection() {
  const products = await getProducts();

  return (
    <section id="catalog" className="py-24 px-6 md:px-12 bg-primary">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <SectionHeader 
            tagline="Línea Consumo B2C"
            title="Catálogo de Objetos Digitales"
            subtitle="Diseños exclusivos optimizados para impresión 3D de alta calidad. Selecciona un objeto y personalízalo a tu gusto."
          />
          
          <div className="flex gap-8 border-b border-border pb-2 overflow-x-auto w-full md:w-auto">
            {["Hogar", "Accesorios", "Regalos", "Gadgets"].map((cat) => (
              <button 
                key={cat}
                className="text-sm uppercase tracking-widest text-neutral hover:text-secondary transition-colors whitespace-nowrap relative group"
              >
                {cat}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-secondary transition-all group-hover:w-full" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard3D
              key={product.id}
              name={product.name}
              price={product.price}
              modelType={product.modelUrl}
              isCustomizable={product.isCustomizable}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
