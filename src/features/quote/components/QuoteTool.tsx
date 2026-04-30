"use client";

import { useQuoteStore } from "@/store/quoteStore";
import { STLViewer } from "./STLViewer";
import { Typography } from "@/components/ui/atoms/Typography";
import { Button } from "@/components/ui/atoms/Button";
import { cn } from "@/lib/utils";
import { Upload, ChevronRight, Info } from "lucide-react";
import { motion } from "framer-motion";
import { createOrder } from "../actions/quoteActions";
import { useState } from "react";


import { MATERIALS, UI_COLORS } from "../constants";

export function QuoteTool() {
  const { 
    file, setFile, 
    material, setMaterial, 
    color, setColor, 
    infill, setInfill, 
    quantity, setQuantity, 
    scale, setScale,
    price, dimensions
  } = useQuoteStore();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) setFile(selectedFile);
  };

  const handleConfirm = async () => {
    if (!file) return alert("Por favor sube un archivo primero");
    
    setIsSubmitting(true);
    try {
      const result = await createOrder({
        material,
        color,
        infill,
        quantity,
        scale,
        price,
        fileName: file.name,
      });
      
      if (result.success) {
        alert("¡Orden confirmada! (Simulación)");
      }
    } catch (error) {
      alert("Error al procesar la orden");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quoter" className="py-24 px-6 md:px-12 bg-primary">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 min-h-[700px]">
          
          {/* Left: Form */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-10">
            <div>
              <Typography variant="small" className="mb-4">Cotizador Instantáneo</Typography>
              <Typography variant="h2" className="mb-6">Sube tu diseño y <br /> cotiza en segundos</Typography>
            </div>

            <div className="space-y-8">
              {/* Upload */}
              <div className="space-y-4">
                <Typography variant="small" className="text-secondary/60">Archivo STL</Typography>
                <label className="group relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border hover:border-secondary transition-colors cursor-pointer bg-surface/30">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 text-neutral mb-2 group-hover:text-secondary transition-colors" />
                    <Typography variant="small" className="text-xs">
                      {file ? file.name : "Arrastra o selecciona un archivo"}
                    </Typography>
                  </div>
                  <input type="file" className="hidden" accept=".stl" onChange={handleFileChange} />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {/* Material */}
                <div className="space-y-4">
                  <Typography variant="small" className="text-secondary/60">Material</Typography>
                  <div className="flex flex-wrap gap-2">
                    {MATERIALS.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMaterial(m.id)}
                        className={cn(
                          "px-4 py-2 border text-[10px] uppercase tracking-widest transition-all",
                          material === m.id ? "bg-secondary text-primary border-secondary" : "border-border hover:border-secondary"
                        )}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div className="space-y-4">
                  <Typography variant="small" className="text-secondary/60">Color</Typography>
                  <div className="flex flex-wrap gap-2">
                    {UI_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        onClick={() => setColor(c.hex)}
                        style={{ backgroundColor: c.hex }}
                        className={cn(
                          "w-8 h-8 border rounded-full transition-transform hover:scale-110",
                          color === c.hex ? "border-secondary scale-110" : "border-border"
                        )}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Sliders */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Typography variant="small" className="text-secondary/60">Relleno (Infill)</Typography>
                    <Typography variant="small" className="text-xs">{infill}%</Typography>
                  </div>
                  <input 
                    type="range" min="15" max="100" step="5" value={infill} 
                    onChange={(e) => setInfill(parseInt(e.target.value))}
                    className="w-full accent-secondary"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Typography variant="small" className="text-secondary/60">Escala</Typography>
                    <Typography variant="small" className="text-xs">{scale}%</Typography>
                  </div>
                  <input 
                    type="range" min="50" max="200" step="10" value={scale} 
                    onChange={(e) => setScale(parseInt(e.target.value))}
                    className="w-full accent-secondary"
                  />
                </div>
              </div>
            </div>

            {/* Price Output */}
            <div className="bg-surface p-8 border border-border flex justify-between items-end">
              <div>
                <Typography variant="small" className="text-neutral mb-1">Precio Estimado</Typography>
                <div className="flex items-baseline gap-2">
                  <Typography variant="h2" className="text-4xl text-secondary">
                    ${price.toFixed(2)}
                  </Typography>
                  <Typography variant="small" className="text-neutral/60">USD</Typography>
                </div>
                <Typography variant="small" className="text-[10px] text-neutral/50 mt-2 flex items-center gap-1">
                  <Info className="w-3 h-3" /> Tiempo de entrega: 2-3 días hábiles
                </Typography>
              </div>
              <Button 
                variant="primary" 
                size="lg" 
                className="group" 
                onClick={handleConfirm}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Procesando..." : "Confirmar"} <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right: Viewer */}
          <div className="lg:col-span-7 relative">
            <STLViewer />
            
            {dimensions.x > 0 && (
              <div className="absolute top-6 right-6 bg-primary/80 backdrop-blur p-4 border border-border space-y-2">
                <Typography variant="small" className="text-[10px] text-neutral">Dimensiones Reales</Typography>
                <div className="space-y-1">
                  <div className="flex justify-between gap-4 text-xs">
                    <span className="text-neutral/60">X:</span> <span>{Math.round(dimensions.x * (scale/100))} mm</span>
                  </div>
                  <div className="flex justify-between gap-4 text-xs">
                    <span className="text-neutral/60">Y:</span> <span>{Math.round(dimensions.y * (scale/100))} mm</span>
                  </div>
                  <div className="flex justify-between gap-4 text-xs">
                    <span className="text-neutral/60">Z:</span> <span>{Math.round(dimensions.z * (scale/100))} mm</span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
