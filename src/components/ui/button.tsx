"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-none border font-mono text-xs uppercase tracking-[0.08em] font-medium whitespace-nowrap transition-all duration-150 ease-out outline-none select-none focus-visible:border-[#E5B84B] focus-visible:ring-1 focus-visible:ring-[#E5B84B] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary:
          "bg-[#E5B84B] text-[#09090B] border-[#E5B84B] hover:bg-[#F2C963] hover:border-[#F2C963]",
        default:
          "bg-[#E5B84B] text-[#09090B] border-[#E5B84B] hover:bg-[#F2C963] hover:border-[#F2C963]",
        outline:
          "bg-transparent text-[#FAFAFA] border-[#3F3F46] hover:border-[#E5B84B] hover:bg-[#E5B84B]/8 hover:text-[#E5B84B]",
      },
      size: {
        default: "h-10 gap-2 px-5",
        sm: "h-8 gap-1.5 px-3.5 text-[11px]",
        lg: "h-12 gap-2.5 px-7 text-xs",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
