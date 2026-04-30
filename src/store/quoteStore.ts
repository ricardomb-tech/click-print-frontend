import { create } from "zustand";
import { STLMetadata } from "@/types";
import { MATERIALS, DEFAULT_INFILL, DEFAULT_SCALE, MIN_PRICE } from "@/features/quote/constants";

interface QuoteState {
  file: File | null;
  material: string;
  color: string;
  infill: number;
  quantity: number;
  scale: number;
  price: number;
  dimensions: { x: number; y: number; z: number };
  stlMetadata: STLMetadata | null;
  
  setFile: (file: File | null) => void;
  setMaterial: (material: string) => void;
  setColor: (color: string) => void;
  setInfill: (infill: number) => void;
  setQuantity: (quantity: number) => void;
  setScale: (scale: number) => void;
  setPrice: (price: number) => void;
  setDimensions: (dimensions: { x: number; y: number; z: number }) => void;
  setSTLMetadata: (metadata: STLMetadata | null) => void;
  
  calculatePrice: () => void;
}

export const useQuoteStore = create<QuoteState>((set, get) => ({
  file: null,
  material: MATERIALS[0].id,
  color: "#FFFFFF",
  infill: DEFAULT_INFILL,
  quantity: 1,
  scale: DEFAULT_SCALE,
  price: 0,
  dimensions: { x: 0, y: 0, z: 0 },
  stlMetadata: null,

  setFile: (file) => set({ file }),
  setMaterial: (material) => {
    set({ material });
    get().calculatePrice();
  },
  setColor: (color) => set({ color }),
  setInfill: (infill) => {
    set({ infill });
    get().calculatePrice();
  },
  setQuantity: (quantity) => {
    set({ quantity });
    get().calculatePrice();
  },
  setScale: (scale) => {
    set({ scale });
    get().calculatePrice();
  },
  setPrice: (price) => set({ price }),
  setDimensions: (dimensions) => {
    set({ dimensions });
    get().calculatePrice();
  },
  setSTLMetadata: (stlMetadata) => set({ stlMetadata }),

  calculatePrice: () => {
    const { material, infill, quantity, scale, dimensions } = get();
    
    if (dimensions.x === 0) return;

    // Base price logic using centralized constants
    const volume = (dimensions.x * dimensions.y * dimensions.z) / 1000; // cm3
    
    const materialObj = MATERIALS.find(m => m.id === material);
    const materialMultiplier = materialObj?.multiplier || 1.2;
    
    const infillFactor = infill / 100;
    const scaleFactor = Math.pow(scale / 100, 3);
    
    const basePrice = volume * materialMultiplier * (0.5 + infillFactor) * scaleFactor;
    const finalPrice = Math.max(MIN_PRICE, basePrice * quantity); 
    
    set({ price: Math.round(finalPrice * 100) / 100 });
  },
}));
