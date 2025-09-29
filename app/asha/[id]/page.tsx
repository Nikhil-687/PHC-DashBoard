import { Breadcrumbs } from "@/components/breadcrumbs"
import { OverviewCard } from "@/components/overview-card"
import { Users, CalendarCheck2, Baby, Syringe, Ambulance, ClipboardList } from "lucide-react"
import Link from "next/link"
import { SimpleBar } from "@/components/charts"

export default function AshaPage({ params }: { params: { id: string } }) {
  const families = [
    {
      id: "f1",
      head: "Ravi Kumar",
      pregnant: 1,
      newborns: 0,
      children: 2,
      lastVisit: "2025-09-20",
      highRisk: "Yes",
      remarks: "Anemia follow-up",
    },
    {
      id: "f2",
      head: "Sita Devi",
      pregnant: 0,
      newborns: 1,
      children: 1,
      lastVisit: "2025-09-18",
      highRisk: "No",
      remarks: "Immunization pending",
    },
  ]
  const issues = [
    { name: "Fever", a: 8, b: 5 },
    { name: "Malnutrition", a: 6, b: 3 },
    { name: "High BP", a: 3, b: 2 },
    { name: "Diarrhea", a: 4, b: 2 },
  ]

  return (
    <main className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-balance">ASHA Overview</h1>
        <p className="text-muted-foreground mt-1">ASHA ID: {params.id}</p>
      </header>

      <Breadcrumbs
        items={[{ label: "PHC", href: "/" }, { label: "Village", href: "/village/v1" }, { label: "ASHA" }]}
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <OverviewCard
          title="Families Assigned"
          value="100"
          icon={<Users className="h-5 w-5" />}
          className="lg:col-span-2"
        />
        <OverviewCard
          title="Visits (This Month)"
          value="68"
          icon={<CalendarCheck2 className="h-5 w-5" />}
          className="lg:col-span-2"
        />
        <OverviewCard title="Pregnant Tracked" value="9" icon={<Baby className="h-5 w-5" />} />
        <OverviewCard title="Pending Immunizations" value="5" icon={<Syringe className="h-5 w-5" />} />
        <OverviewCard title="Referrals Raised" value="3" icon={<Ambulance className="h-5 w-5" />} />
        <OverviewCard title="Data Completeness" value="94%" icon={<ClipboardList className="h-5 w-5" />} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border bg-card">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-lg font-medium">Families</h2>
            <span className="text-sm text-muted-foreground">High-risk flags & remarks</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr className="[&>th]:px-3 [&>th]:py-2 text-left">
                  <th>Family</th>
                  <th>Head</th>
                  <th>Pregnant</th>
                  <th>Newborns</th>
                  <th>Children</th>
                  <th>Last Visit</th>
                  <th>High-Risk</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {families.map((f) => (
                  <tr key={f.id} className="border-t hover:bg-muted/30">
                    <td className="px-3 py-2">
                      <Link className="underline underline-offset-4" href={`/family/${f.id}`}>
                        {f.id.toUpperCase()}
                      </Link>
                    </td>
                    <td className="px-3 py-2">{f.head}</td>
                    <td className="px-3 py-2">{f.pregnant}</td>
                    <td className="px-3 py-2">{f.newborns}</td>
                    <td className="px-3 py-2">{f.children}</td>
                    <td className="px-3 py-2">{f.lastVisit}</td>
                    <td className="px-3 py-2">{f.highRisk}</td>
                    <td className="px-3 py-2">{f.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-2 font-medium">Top Issues</h3>
          <SimpleBar data={issues} />
        </div>
      </section>
    </main>
  )
}
