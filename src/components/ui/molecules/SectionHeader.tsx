import { Typography } from "@/components/ui/atoms/Typography";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tagline?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeader({
  title,
  subtitle,
  tagline,
  align = "left",
  className,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-4",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {tagline && (
        <Typography
          variant="small"
          className={cn(dark ? "text-neutral" : "text-neutral")}
        >
          {tagline}
        </Typography>
      )}
      <Typography
        variant="h2"
        className={cn("leading-tight", dark ? "text-primary" : "text-secondary")}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="p"
          className={cn(dark ? "text-neutral" : "text-neutral")}
        >
          {subtitle}
        </Typography>
      )}
    </div>
  );
}
