import { Product } from "@/types";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Lámpara Litofanía",
    slug: "lampara-litofania",
    description: "Cilindro decorativo con texturas personalizadas que cobran vida con la luz.",
    price: 45.0,
    category: "Hogar",
    type: "LAMP",
    modelUrl: "cylinder",
    isCustomizable: true,
    metadata: {
      material: ["PLA", "Resina"],
      colors: ["Blanco", "Hueso"],
      basePrice: 40,
    }
  },
  {
    id: "2",
    name: "Organizador de Escritorio",
    slug: "organizador-escritorio",
    description: "Sistema modular para tus herramientas de trabajo y dispositivos.",
    price: 25.0,
    category: "Accesorios",
    type: "ORGANIZER",
    modelUrl: "box",
    isCustomizable: false,
    metadata: {
      material: ["PLA", "PETG"],
      colors: ["Negro", "Gris"],
      basePrice: 20,
    }
  },
  {
    id: "3",
    name: "Maceta de Diseño",
    slug: "maceta-design",
    description: "Geometría paramétrica para tus plantas con autoriego opcional.",
    price: 35.0,
    category: "Hogar",
    type: "POT",
    modelUrl: "knot",
    isCustomizable: true,
    metadata: {
      material: ["PETG", "TPU"],
      colors: ["Terracota", "Gris", "Blanco"],
      basePrice: 30,
    }
  },
  {
    id: "4",
    name: "Llavero Personalizado",
    slug: "llavero-personalizado",
    description: "Placa con texto extruido y logo de tu empresa.",
    price: 12.0,
    category: "Accesorios",
    type: "KEYCHAIN",
    modelUrl: "torus",
    isCustomizable: true,
    metadata: {
      material: ["PLA", "PETG"],
      colors: ["Varios"],
      basePrice: 10,
    }
  }
];

export async function getProducts(category?: string): Promise<Product[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  if (category) {
    return MOCK_PRODUCTS.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  return MOCK_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return MOCK_PRODUCTS.find((p) => p.slug === slug);
}
