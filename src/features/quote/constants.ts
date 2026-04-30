/**
 * Quote Tool Constants
 */

export const MATERIALS = [
  { id: "PLA", name: "PLA", multiplier: 1.2, colors: ["Blanco", "Negro", "Gris"] },
  { id: "PETG", name: "PETG", multiplier: 1.5, colors: ["Translúcido", "Negro", "Blanco"] },
  { id: "TPU", name: "TPU (Flexible)", multiplier: 1.8, colors: ["Negro", "Gris"] },
  { id: "Resina", name: "Resina (Alta Res.)", multiplier: 2.5, colors: ["Gris", "Transparente"] },
] as const;

export const UI_COLORS = [
  { name: "Blanco", hex: "#FFFFFF" },
  { name: "Negro", hex: "#111111" },
  { name: "Gris", hex: "#6B6B6B" },
  { name: "Plata", hex: "#D4D4D4" },
  { name: "Crema", hex: "#F5F5F5" },
] as const;

export const DEFAULT_INFILL = 15;
export const DEFAULT_SCALE = 100;
export const MIN_PRICE = 5;
