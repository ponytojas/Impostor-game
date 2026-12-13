import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// A physical key: top highlight, bottom edge, travels 1px when pressed
const keyVariants = cva(
  "inline-flex shrink-0 select-none items-center justify-center gap-2 font-medium shadow-key transition-[transform,box-shadow,background-color] duration-(--ic-motion-duration-fast) ease-standard active:translate-y-px active:shadow-key-pressed disabled:pointer-events-none disabled:border disabled:border-dashed disabled:border-line-strong disabled:bg-transparent disabled:text-ink-muted disabled:shadow-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        owner: "bg-owner text-owner-contrast",
        neutral: "bg-raised text-ink",
        screen: "bg-screen text-screen-text",
      },
      size: {
        md: "h-11 rounded-md px-4 text-md",
        lg: "h-14 rounded-md px-6 text-md",
        round: "size-11 rounded-full",
      },
    },
    defaultVariants: { variant: "neutral", size: "md" },
  },
)

export function Key({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ComponentProps<"button"> & VariantProps<typeof keyVariants>) {
  return <button type={type} className={cn(keyVariants({ variant, size }), className)} {...props} />
}
