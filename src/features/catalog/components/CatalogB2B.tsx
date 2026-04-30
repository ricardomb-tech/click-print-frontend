"use client";
import { SectionHeader } from "@/components/ui/molecules/SectionHeader";
import { Settings, Shield, Zap, Box } from "lucide-react";
import { Button } from "@/components/ui/atoms/Button";
import { Typography } from "@/components/ui/atoms/Typography";
import { motion } from "framer-motion";

export function CatalogB2B() {
  return (
    <section id="b2b" className="py-24 px-6 md:px-12 bg-secondary text-primary">
      <div className="max-w-screen-2xl mx-auto">
        <SectionHeader 
          dark
          tagline="Servicios Industriales"
          title="Soluciones TAA para Ingeniería"
          subtitle="Manufactura aditiva avanzada para prototipado rápido y producción de bajo volumen. Materiales técnicos certificados para aplicaciones industriales."
          className="mb-16"
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
          {/* Main Large Cell */}
          <div className="md:col-span-2 md:row-span-2 bg-neutral/10 border border-neutral/20 p-10 flex flex-col justify-between group hover:border-primary/40 transition-all">
            <div className="space-y-6">
              <Settings className="w-12 h-12 text-primary" />
              <div>
                <Typography variant="h3" className="text-3xl mb-4">Prototipado de Alta Fidelidad</Typography>
                <Typography variant="p" className="text-neutral/80">
                  Iteraciones rápidas en 24-48h con precisión dimensional de hasta 0.1mm.
                </Typography>
              </div>
            </div>
            <Button variant="outline" className="w-fit">Contactar Ingeniería</Button>
          </div>

          {/* Medium Cells */}
          <div className="md:col-span-2 bg-neutral/10 border border-neutral/20 p-8 flex items-center justify-between group hover:border-primary/40 transition-all">
            <div className="max-w-[60%]">
              <Typography variant="h3" className="text-xl mb-2">Piezas de Repuesto</Typography>
              <Typography variant="small" className="text-neutral/60 lowercase tracking-normal">Digitalización y fabricación de componentes descontinuados.</Typography>
            </div>
            <Box className="w-16 h-16 text-neutral/20 group-hover:text-primary transition-colors" />
          </div>

          <div className="bg-neutral/10 border border-neutral/20 p-8 flex flex-col justify-between group hover:border-primary/40 transition-all">
            <Shield className="w-8 h-8 text-neutral/40 group-hover:text-primary transition-colors" />
            <Typography variant="small" className="font-bold">Materiales de Ingeniería</Typography>
          </div>

          <div className="bg-neutral/10 border border-neutral/20 p-8 flex flex-col justify-between group hover:border-primary/40 transition-all">
            <Zap className="w-8 h-8 text-neutral/40 group-hover:text-primary transition-colors" />
            <Typography variant="small" className="font-bold">Entrega Priority</Typography>
          </div>
        </div>

        {/* Materials Table */}
        <div className="mt-24">
          <Typography variant="small" className="mb-8 block">Guía de Materiales Técnicos</Typography>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { name: "PLA+", strength: 60, temp: 40, detail: "Biodegradable, Alta precisión" },
              { name: "PETG", strength: 80, temp: 70, detail: "Resistente a químicos y UV" },
              { name: "ABS", strength: 85, temp: 95, detail: "Alta resistencia al impacto" },
              { name: "Nylon CF", strength: 100, temp: 150, detail: "Reforzado con Fibra de Carbono" }
            ].map((mat) => (
              <div key={mat.name} className="space-y-6">
                <Typography variant="h3" className="text-xl">{mat.name}</Typography>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-neutral">
                      <span>Resistencia</span>
                      <span>{mat.strength}%</span>
                    </div>
                    <div className="h-[2px] bg-neutral/20 w-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${mat.strength}%` }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-neutral">
                      <span>Temperatura Máx</span>
                      <span>{mat.temp}°C</span>
                    </div>
                    <div className="h-[2px] bg-neutral/20 w-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(mat.temp/200)*100}%` }}
                        className="h-full bg-neutral"
                      />
                    </div>
                  </div>
                </div>
                <Typography variant="small" className="text-[11px] text-neutral/60 lowercase tracking-normal">
                  {mat.detail}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
