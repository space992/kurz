import Link from "next/link"
import { Lock, CheckCircle2, Play, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export type ModuleStatus = "locked" | "active" | "completed"

interface ModuleCardProps {
  id: number
  title: string
  icon: string
  status: ModuleStatus
}

export function ModuleCard({ id, title, icon, status }: ModuleCardProps) {
  const isLocked = status === "locked"

  const statusConfig = {
    locked: {
      bgClass: "bg-muted/50 border-border/30",
      textClass: "text-muted-foreground",
      badge: (
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="h-3.5 w-3.5" />
          Zamčeno
        </span>
      ),
      subtitle: "Odemkne se po dokončení předchozího modulu",
    },
    active: {
      bgClass: "bg-card border-primary/50 hover:border-primary hover:shadow-md",
      textClass: "text-foreground",
      badge: (
        <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          <Play className="h-3 w-3" />
          Aktivní
        </span>
      ),
      subtitle: "Klikni pro zobrazení",
    },
    completed: {
      bgClass: "bg-card border-emerald-500/30 hover:border-emerald-500/50 hover:shadow-md",
      textClass: "text-foreground",
      badge: (
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3 w-3" />
          Hotovo
        </span>
      ),
      subtitle: "Klikni pro opakování",
    },
  }

  const config = statusConfig[status]

  const CardContent = (
    <div
      className={cn(
        "relative flex items-center gap-4 rounded-xl border p-4 transition-all duration-200",
        config.bgClass,
        !isLocked && "cursor-pointer",
      )}
    >
      <div
        className={cn(
          "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl",
          status === "locked" ? "bg-muted" : status === "completed" ? "bg-emerald-500/10" : "bg-primary/10",
        )}
      >
        {icon}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className={cn("font-semibold", config.textClass)}>
            Modul {id}: {title}
          </h3>
          {config.badge}
        </div>
        <p className="text-sm text-muted-foreground">{config.subtitle}</p>
      </div>

      {!isLocked && status === "completed" && <RotateCcw className="h-4 w-4 text-muted-foreground" />}
    </div>
  )

  if (isLocked) {
    return CardContent
  }

  return <Link href={`/kurz/modul/${id}`}>{CardContent}</Link>
}
