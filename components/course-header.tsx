import { Film } from "lucide-react"

interface CourseHeaderProps {
  studentName: string
  progress: number
}

export function CourseHeader({ studentName, progress }: CourseHeaderProps) {
  return (
    <header className="border-b border-border/50 bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Film className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Videokurz od bratra</h1>
              <p className="text-sm text-muted-foreground">Pro {studentName}</p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 sm:items-end">
            <span className="text-sm font-medium text-foreground">Celkový pokrok: {progress}%</span>
            <div className="h-2 w-full sm:w-48 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
