"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { CheckCircle2 } from "lucide-react"

interface CompletionCheckboxProps {
  moduleId: number
  userId: string
  isCompleted: boolean
  isLastModule: boolean
}

export function CompletionCheckbox({ moduleId, userId, isCompleted, isLastModule }: CompletionCheckboxProps) {
  const [checked, setChecked] = useState(isCompleted)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleChange = async (newChecked: boolean) => {
    setIsLoading(true)
    const supabase = createClient()

    try {
      if (newChecked) {
        // Mark as completed
        const { error } = await supabase.from("module_progress").upsert(
          {
            user_id: userId,
            module_id: moduleId,
            completed: true,
            completed_at: new Date().toISOString(),
          },
          {
            onConflict: "user_id,module_id",
          },
        )

        if (error) throw error
      } else {
        // Mark as not completed
        const { error } = await supabase
          .from("module_progress")
          .update({ completed: false, completed_at: null })
          .eq("user_id", userId)
          .eq("module_id", moduleId)

        if (error) throw error
      }

      setChecked(newChecked)
      router.refresh()
    } catch (error) {
      console.error("Error updating progress:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4">
      <Checkbox
        id="completed"
        checked={checked}
        onCheckedChange={(val) => handleChange(val as boolean)}
        disabled={isLoading}
        className="h-5 w-5 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
      />
      <Label htmlFor="completed" className="flex cursor-pointer items-center gap-2 text-base font-medium">
        {checked ? (
          <>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            <span className="text-emerald-600 dark:text-emerald-400">Splněno!</span>
            {!isLastModule && (
              <span className="text-sm font-normal text-muted-foreground">(další modul je odemčený)</span>
            )}
          </>
        ) : (
          <span className="text-foreground">Označit jako splněné</span>
        )}
      </Label>
    </div>
  )
}
