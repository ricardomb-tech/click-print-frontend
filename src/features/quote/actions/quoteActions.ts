"use server";

import { z } from "zod";

const OrderSchema = z.object({
  material: z.string(),
  color: z.string(),
  infill: z.number(),
  quantity: z.number(),
  scale: z.number(),
  price: z.number(),
  fileName: z.string(),
});

export async function createOrder(data: z.infer<typeof OrderSchema>) {
  // Simulate database mutation
  console.log("Creating order in database...", data);
  
  await new Promise((resolve) => setTimeout(resolve, 2000));
  
  // In a real app, integrate with Stripe Checkout here
  return {
    success: true,
    message: "Orden creada exitosamente",
    redirectUrl: "/checkout-simulated",
  };
}
