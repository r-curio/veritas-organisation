import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full border font-mono text-[0.68rem] uppercase tracking-[0.2em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-border bg-elevated/60 px-3.5 py-1.5 text-muted",
        primary:
          "border-primary/30 bg-primary/10 px-3.5 py-1.5 text-primary",
        ghost: "border-transparent px-1 py-0 text-faint",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
