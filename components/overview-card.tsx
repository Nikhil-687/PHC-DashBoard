import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type OverviewCardProps = {
  title: string
  value: string | number
  icon: ReactNode
  className?: string
  caption?: string
}

export function OverviewCard({ title, value, icon, className, caption }: OverviewCardProps) {
  return (
    <Card className={cn("bg-card text-card-foreground", className)} role="region" aria-label={title}>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-sm font-medium text-muted-foreground text-pretty">{title}</CardTitle>
        <div className="text-primary">{icon}</div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-2xl font-semibold">{value}</div>
        {caption ? <p className="text-xs text-muted-foreground mt-1">{caption}</p> : null}
      </CardContent>
    </Card>
  )
}
