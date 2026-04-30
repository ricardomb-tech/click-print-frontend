import { Typography } from "@/components/ui/atoms/Typography";
import { SectionHeader } from "@/components/ui/molecules/SectionHeader";
import { Navbar } from "@/components/ui/organisms/Navbar";
import { Footer } from "@/components/ui/organisms/Footer";

export const metadata = {
  title: "Nosotros | Click Print",
  description: "Conoce la visión de Click Print y nuestro compromiso con la manufactura aditiva y la calidad técnica.",
};

export default function AboutPage() {
  return (
    <main className="bg-primary min-h-screen">
      <Navbar />
      
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionHeader 
            tagline="Nuestra Visión"
            title="Manufactura Distribuida para un Mundo Sostenible"
            subtitle="En Click Print, no solo imprimimos objetos; habilitamos una nueva infraestructura para la creación física."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
            <div className="space-y-8">
              <Typography variant="h3">El Futuro es Local</Typography>
              <Typography variant="p">
                Creemos que la cadena de suministro tradicional está rota. Transportar objetos a través del océano es ineficiente y contaminante. Click Print permite que el diseño viaje digitalmente y se fabrique a pocos kilómetros del consumidor final.
              </Typography>
              <Typography variant="p">
                Nuestra red de nodos de manufactura garantiza que cada pieza se imprima con los más altos estándares de calidad, utilizando materiales biodegradables y procesos optimizados.
              </Typography>
            </div>
            
            <div className="bg-surface p-12 border border-border flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <Typography variant="small" className="text-secondary font-bold">Compromiso Técnico</Typography>
                <Typography variant="h3" className="text-xl">Calidad Industrial</Typography>
                <Typography variant="p" className="text-sm">
                  Cada pieza técnica que fabricamos pasa por un riguroso control de calidad dimensional y de resistencia mecánica.
                </Typography>
              </div>
              <div className="space-y-2">
                <Typography variant="small" className="text-secondary font-bold">Sostenibilidad</Typography>
                <Typography variant="h3" className="text-xl">Residuos Cero</Typography>
                <Typography variant="p" className="text-sm">
                  Solo fabricamos lo que se necesita. Sin sobreproducción, sin inventarios obsoletos.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
