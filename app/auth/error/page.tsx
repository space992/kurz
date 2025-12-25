import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 bg-background">
      <div className="w-full max-w-sm">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-2xl">Něco se pokazilo</CardTitle>
          </CardHeader>
          <CardContent>
            {params?.error ? (
              <p className="text-sm text-muted-foreground">Chyba: {params.error}</p>
            ) : (
              <p className="text-sm text-muted-foreground">Nastala neznámá chyba.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
