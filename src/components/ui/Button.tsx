"use client";

import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--royal)] focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-br from-[var(--royal)] to-[var(--royal-dark)] text-white shadow-[var(--shadow-blue)] hover:shadow-[0_12px_30px_rgba(26,86,232,0.45)] hover:-translate-y-[1px] rounded-full",
        secondary:
          "border-2 border-[var(--royal)] text-[var(--royal)] bg-transparent hover:bg-[var(--royal)] hover:text-white hover:shadow-[var(--shadow-blue)] rounded-full",
        ghost:
          "text-[var(--foreground)] bg-transparent hover:bg-[var(--gray-100)] rounded-full",
        navy:
          "bg-[var(--navy)] text-white hover:bg-[var(--navy-light)] shadow-md rounded-full",
        danger:
          "bg-red-600 text-white hover:bg-red-700 shadow-sm rounded-full",
        outline:
          "border border-[var(--border)] text-[var(--foreground)] bg-white hover:bg-[var(--gray-50)] rounded-[var(--radius)]",
        glass:
          "glass text-white border-white/20 hover:bg-white/15 rounded-full",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-2.5 text-sm",
        lg: "px-7 py-3 text-base",
        xl: "px-8 py-3.5 text-base",
        icon: "p-2.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild, loading, leftIcon, rightIcon, children, disabled, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
