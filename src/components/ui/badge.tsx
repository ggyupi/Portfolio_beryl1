import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "cyber"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        {
          "border-transparent bg-primary text-black": variant === "default",
          "border-transparent bg-secondary text-white": variant === "secondary",
          "text-foreground border-border": variant === "outline",
          "border-primary text-primary bg-primary/10 shadow-[0_0_5px_rgba(0,240,255,0.3)] font-mono": variant === "cyber",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
