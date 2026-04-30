"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-xs font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 uppercase tracking-[0.15em]",
  {
    variants: {
      variant: {
        primary:
          "bg-secondary text-primary hover:bg-neutral border border-secondary hover:border-neutral",
        secondary:
          "bg-primary text-secondary hover:bg-surface border border-secondary/20",
        outline:
          "border-2 border-secondary bg-transparent text-secondary hover:bg-secondary hover:text-primary",
        ghost:
          "bg-transparent text-secondary hover:bg-secondary/5 border border-transparent",
        link: "text-secondary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-10",
        sm: "h-9 px-6",
        lg: "h-14 px-14 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "ref">,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
