import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 rounded-xl border border-input bg-white/80 px-3.5 py-2 text-sm text-foreground shadow-[0_1px_2px_rgba(11,16,32,0.04)] transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground/70 selection:bg-teal selection:text-white file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-teal focus-visible:ring-[3px] focus-visible:ring-teal/18 aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  )
}

export { Input }
