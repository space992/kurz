import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { modulesData } from "@/lib/modules-data"
import { ModuleSection } from "@/components/module-section"
import { CompletionCheckbox } from "@/components/completion-checkbox"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BookOpen, Target, Lightbulb, Calendar, ExternalLink } from "lucide-react"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ModulePage({ params }: PageProps) {
  const { id } = await params
  const moduleId = Number.parseInt(id, 10)

  // Validate module ID
  const module = modulesData.find((m) => m.id === moduleId)
  if (!module) {
    notFound()
  }

  const supabase = await createClient()

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData?.user) {
    redirect("/auth/login")
  }

  // Fetch all progress to check if module is accessible
  const { data: progressData } = await supabase
    .from("module_progress")
    .select("module_id, completed")
    .eq("user_id", userData.user.id)

  const completedModules = new Set(progressData?.filter((p) => p.completed).map((p) => p.module_id) || [])

  // Check if module is accessible
  const isAccessible = moduleId === 1 || completedModules.has(moduleId - 1) || completedModules.has(moduleId)

  if (!isAccessible) {
    redirect("/kurz")
  }

  const isCompleted = completedModules.has(moduleId)
  const isLastModule = moduleId === modulesData.length

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card">
        <div className="container mx-auto px-4 py-4">
          <Link href="/kurz">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Zpět na přehled
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          {/* Module Header */}
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-4xl">
              {module.icon}
            </div>
            <h1 className="text-3xl font-bold text-foreground">
              Modul {module.id}: {module.title}
            </h1>
          </div>

          <div className="flex flex-col gap-6">
            {/* Theory Section */}
            <ModuleSection icon={<BookOpen className="h-5 w-5" />} title="Teorie">
              <ul className="space-y-2">
                {module.theory.content.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {module.theory.links && module.theory.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {module.theory.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {link.text}
                    </a>
                  ))}
                </div>
              )}
            </ModuleSection>

            {/* Exercise Section */}
            <ModuleSection icon={<Target className="h-5 w-5" />} title="Praktické cvičení">
              <p className="mb-4">{module.exercise.description}</p>
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm font-medium text-muted-foreground">Co odevzdat:</p>
                <p className="mt-1 font-medium">{module.exercise.deliverable}</p>
              </div>
            </ModuleSection>

            {/* Tip Section */}
            <ModuleSection
              icon={<Lightbulb className="h-5 w-5" />}
              title="Tip ode mě"
              className="border-amber-500/30 bg-amber-500/5"
            >
              <p className="italic">{module.tip}</p>
            </ModuleSection>

            {/* Consultation Section */}
            <ModuleSection icon={<Calendar className="h-5 w-5" />} title="Konzultace">
              <p>{module.consultation}</p>
            </ModuleSection>

            {/* Completion Checkbox */}
            <CompletionCheckbox
              moduleId={moduleId}
              userId={userData.user.id}
              isCompleted={isCompleted}
              isLastModule={isLastModule}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
