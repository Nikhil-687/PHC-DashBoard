import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Bell } from "lucide-react"

export function AlertsPanel({ title = "Alerts", items }: { title?: string; items: string[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm text-pretty">{title}</CardTitle>
        <Bell className="h-4 w-4 text-primary" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        <ul className="grid gap-3">
          {items.map((msg, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 text-destructive" aria-hidden="true" />
              <span className="text-sm text-pretty">{msg}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
