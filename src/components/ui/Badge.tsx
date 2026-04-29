import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold tracking-wide uppercase rounded-full",
  {
    variants: {
      variant: {
        sale: "bg-[var(--royal)] text-white",
        rent: "bg-[var(--success)] text-white",
        featured: "bg-gradient-to-r from-amber-400 to-amber-600 text-white",
        available: "bg-emerald-100 text-emerald-700",
        sold: "bg-red-100 text-red-700",
        rented: "bg-purple-100 text-purple-700",
        pending: "bg-yellow-100 text-yellow-700",
        default: "bg-[var(--gray-100)] text-[var(--gray-700)]",
        navy: "bg-[var(--navy)] text-white",
        blue: "bg-[var(--sky)] text-[var(--royal)]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
