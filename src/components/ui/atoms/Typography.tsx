import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const typographyVariants = cva("transition-colors duration-300", {
  variants: {
    variant: {
      h1: "text-6xl md:text-[5.5rem] font-black leading-[0.9] tracking-tighter uppercase",
      h2: "text-4xl md:text-6xl font-bold tracking-tight uppercase",
      h3: "text-2xl md:text-3xl font-semibold tracking-tight",
      p: "text-base md:text-lg leading-relaxed text-neutral/90 font-light",
      small: "text-[0.7rem] font-bold uppercase tracking-[0.2em] text-neutral",
      hero: "text-[12vw] font-black leading-[0.8] uppercase tracking-tighter text-secondary",
    },
  },
  defaultVariants: {
    variant: "p",
  },
});

interface TypographyProps
  extends React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement>,
    VariantProps<typeof typographyVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant, as, ...props }, ref) => {
    const Component = as || (variant === "hero" ? "h1" : variant || "p");
    return (
      <Component
        ref={ref as any}
        className={cn(typographyVariants({ variant, className }))}
        {...props}
      />
    );
  }
);
Typography.displayName = "Typography";

export { Typography, typographyVariants };
