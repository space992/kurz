import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CourseHeader } from "@/components/course-header"
import { ModuleCard, type ModuleStatus } from "@/components/module-card"
import { modulesData } from "@/lib/modules-data"

export default async function CoursePage() {
  const supabase = await createClient()

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData?.user) {
    redirect("/auth/login")
  }

  // Fetch module progress
  const { data: progressData } = await supabase
    .from("module_progress")
    .select("module_id, completed")
    .eq("user_id", userData.user.id)

  // Create a map of completed modules
  const completedModules = new Set(progressData?.filter((p) => p.completed).map((p) => p.module_id) || [])

  // Calculate module statuses
  const getModuleStatus = (moduleId: number): ModuleStatus => {
    if (completedModules.has(moduleId)) return "completed"

    // First module is always unlocked
    if (moduleId === 1) return "active"

    // Check if previous module is completed
    if (completedModules.has(moduleId - 1)) return "active"

    return "locked"
  }

  // Calculate overall progress
  const totalModules = modulesData.length
  const completedCount = completedModules.size
  const progress = Math.round((completedCount / totalModules) * 100)

  // Get student name from user metadata or email
  const studentName = userData.user.user_metadata?.name || userData.user.email?.split("@")[0] || "Sestřičko"

  return (
    <div className="min-h-screen bg-background">
      <CourseHeader studentName={studentName} progress={progress} />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">Moduly kurzu</h2>
          <p className="mt-1 text-muted-foreground">
            Postupuj krok za krokem. Další modul se odemkne po splnění předchozího.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {modulesData.map((module) => (
            <ModuleCard
              key={module.id}
              id={module.id}
              title={module.title}
              icon={module.icon}
              status={getModuleStatus(module.id)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
