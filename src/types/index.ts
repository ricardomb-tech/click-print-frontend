/**
 * CLICK PRINT - Global Type Definitions
 */

export type ProductType = "LAMP" | "KEYCHAIN" | "ORGANIZER" | "POT" | "GADGET" | "TECHNICAL";

export interface BaseProductMetadata {
  material: string[];
  colors: string[];
  basePrice: number;
  weight_est?: number; // estimated weight in grams
  printTime_est?: number; // estimated print time in minutes
}

export interface LampMetadata extends BaseProductMetadata {
  socketType?: "E27" | "E14" | "USB";
  maxWattage?: number;
}

export interface KeychainMetadata extends BaseProductMetadata {
  maxCharacters?: number;
  attachmentType?: "Ring" | "Clasp";
}

export type ProductMetadata = BaseProductMetadata | LampMetadata | KeychainMetadata;

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  type: ProductType;
  modelUrl: string;
  isCustomizable: boolean;
  metadata: ProductMetadata;
}

export interface STLMetadata {
  fileName: string;
  fileSize: number;
  dimensions: {
    x: number;
    y: number;
    z: number;
  };
  volume: number; // in mm3
  surfaceArea: number; // in mm2
}

export interface OrderData {
  productId?: string;
  material: string;
  color: string;
  infill: number;
  quantity: number;
  scale: number;
  price: number;
  stlMetadata?: STLMetadata;
}

export type ActionResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
};
