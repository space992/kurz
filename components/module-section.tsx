import type React from "react"
import { cn } from "@/lib/utils"

interface ModuleSectionProps {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
  className?: string
}

export function ModuleSection({ icon, title, children, className }: ModuleSectionProps) {
  return (
    <section className={cn("rounded-xl border border-border/50 bg-card p-5", className)}>
      <div className="mb-4 flex items-center gap-2 border-b border-border/50 pb-3">
        <span className="text-primary">{icon}</span>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <div className="text-foreground/90">{children}</div>
    </section>
  )
}
