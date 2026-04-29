"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

const SelectTrigger = ({ className, children, ...props }: SelectPrimitive.SelectTriggerProps & { className?: string }) => (
  <SelectPrimitive.Trigger
    className={cn(
      "flex h-11 w-full items-center justify-between rounded-[var(--radius)] border-[1.5px] border-[var(--border)] bg-white px-4 py-2 text-[0.9375rem] text-[var(--foreground)] transition-all outline-none focus:border-[var(--royal)] focus:shadow-[0_0_0_3px_rgba(26,86,232,0.12)] disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
);

const SelectContent = ({ className, children, ...props }: SelectPrimitive.SelectContentProps & { className?: string }) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      className={cn(
        "relative z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-white shadow-[var(--shadow-lg)] animate-in fade-in-0 zoom-in-95",
        className
      )}
      position="popper"
      sideOffset={4}
      {...props}
    >
      <SelectPrimitive.Viewport className="p-1">
        {children}
      </SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
);

const SelectItem = ({ className, children, ...props }: SelectPrimitive.SelectItemProps & { className?: string }) => (
  <SelectPrimitive.Item
    className={cn(
      "relative flex cursor-pointer select-none items-center rounded-[var(--radius-sm)] py-2.5 pl-8 pr-4 text-sm text-[var(--foreground)] outline-none focus:bg-[var(--sky)] focus:text-[var(--royal)] data-[state=checked]:bg-[var(--sky)] data-[state=checked]:text-[var(--royal)]",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
);

const SelectLabel = ({ className, ...props }: SelectPrimitive.SelectLabelProps & { className?: string }) => (
  <SelectPrimitive.Label
    className={cn("py-1.5 pl-8 pr-2 text-xs font-semibold text-[var(--gray-500)] uppercase tracking-wider", className)}
    {...props}
  />
);

export { Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectItem, SelectLabel };
