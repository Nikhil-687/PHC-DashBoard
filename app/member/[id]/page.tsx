import { Breadcrumbs } from "@/components/breadcrumbs"
import { OverviewCard } from "@/components/overview-card"
import { HeartPulse, Syringe, Stethoscope, CalendarDays, Weight as Weights } from "lucide-react"

export default function MemberPage({ params }: { params: { id: string } }) {
  return (
    <main className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-balance">Member Profile</h1>
        <p className="text-muted-foreground mt-1">Member ID: {params.id}</p>
      </header>

      <Breadcrumbs
        items={[
          { label: "PHC", href: "/" },
          { label: "Village", href: "/village/v1" },
          { label: "ASHA", href: "/asha/a1" },
          { label: "Family", href: "/family/f1" },
          { label: "Member" },
        ]}
      />

      {/* Header info examples */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OverviewCard title="Status" value="Pregnant" icon={<Stethoscope className="h-5 w-5" />} />
        <OverviewCard title="ANC Visits" value="3" icon={<CalendarDays className="h-5 w-5" />} />
        <OverviewCard title="TT Injections" value="TT1, TT2" icon={<Syringe className="h-5 w-5" />} />
        <OverviewCard title="Risk Flags" value="Anemia" icon={<HeartPulse className="h-5 w-5" />} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border bg-card p-4 lg:col-span-2">
          <h3 className="mb-3 font-medium">Checks & Counseling</h3>
          <ul className="grid gap-2 text-sm">
            <li>
              <span className="inline-block w-44 text-muted-foreground">Nutrition Counseling</span> ✔️
            </li>
            <li>
              <span className="inline-block w-44 text-muted-foreground">TB Symptom Check</span> ✔️
            </li>
            <li>
              <span className="inline-block w-44 text-muted-foreground">VHSND Participation</span> ❌
            </li>
          </ul>

          <h3 className="mb-2 mt-5 font-medium">Danger Signs</h3>
          <ul className="list-disc pl-5 text-sm text-muted-foreground">
            <li>Fatigue, pallor (monitor)</li>
          </ul>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-3 font-medium">Vitals</h3>
          <ul className="grid gap-2 text-sm">
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Weight</span>
              <span className="flex items-center gap-1">
                <Weights className="h-4 w-4" /> 54.3 kg
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">BP</span>
              <span>118/76</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Next Visit</span>
              <span>2025-10-08</span>
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}
