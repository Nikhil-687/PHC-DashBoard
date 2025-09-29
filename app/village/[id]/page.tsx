import { Breadcrumbs } from "@/components/breadcrumbs"
import { OverviewCard } from "@/components/overview-card"
import Link from "next/link"
import { Users, Syringe, Baby, Pill, Ambulance } from "lucide-react"
import { SimplePie, TinyLine } from "@/components/charts"

export default function VillagePage({ params }: { params: { id: string } }) {
  const { id } = params
  const ashas = [
    {
      id: "a1",
      name: "Asha Devi",
      families: 52,
      pregnant: 4,
      newborns: 2,
      children: 14,
      anc: 84,
      gaps: 3,
      referrals: 2,
    },
    { id: "a2", name: "Kiran", families: 48, pregnant: 3, newborns: 1, children: 12, anc: 88, gaps: 1, referrals: 1 },
  ]
  const pie = [
    { name: "Completed", value: 80 },
    { name: "Pending", value: 20 },
  ]
  const trend = [
    { name: "Jan", value: 20 },
    { name: "Feb", value: 28 },
    { name: "Mar", value: 32 },
    { name: "Apr", value: 30 },
    { name: "May", value: 34 },
    { name: "Jun", value: 36 },
  ]

  return (
    <main className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-balance">Village Overview</h1>
        <p className="text-muted-foreground mt-1">Village ID: {id}</p>
      </header>

      <Breadcrumbs items={[{ label: "PHC", href: "/" }, { label: "Village" }]} />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <OverviewCard title="Households" value="240" icon={<Users className="h-5 w-5" />} className="lg:col-span-2" />
        <OverviewCard title="Members" value="1,060" icon={<Users className="h-5 w-5" />} className="lg:col-span-2" />
        <OverviewCard title="Pregnant Women" value="18" icon={<Baby className="h-5 w-5" />} />
        <OverviewCard title="Under-5" value="62" icon={<Syringe className="h-5 w-5" />} />
        <OverviewCard title="Medicines (cycle)" value="420" icon={<Pill className="h-5 w-5" />} />
        <OverviewCard title="Referrals" value="9" icon={<Ambulance className="h-5 w-5" />} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border bg-card">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-lg font-medium">ASHA Performance</h2>
            <span className="text-sm text-muted-foreground">Coverage & gaps</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr className="[&>th]:px-3 [&>th]:py-2 text-left">
                  <th>ASHA</th>
                  <th>Families</th>
                  <th>Pregnant</th>
                  <th>Newborns</th>
                  <th>Children</th>
                  <th>ANC %</th>
                  <th>Immun. Gaps</th>
                  <th>Referrals</th>
                </tr>
              </thead>
              <tbody>
                {ashas.map((a) => (
                  <tr key={a.id} className="border-t hover:bg-muted/30">
                    <td className="px-3 py-2">
                      <Link href={`/asha/${a.id}`} className="underline underline-offset-4">
                        {a.name}
                      </Link>
                    </td>
                    <td className="px-3 py-2">{a.families}</td>
                    <td className="px-3 py-2">{a.pregnant}</td>
                    <td className="px-3 py-2">{a.newborns}</td>
                    <td className="px-3 py-2">{a.children}</td>
                    <td className="px-3 py-2">{a.anc}%</td>
                    <td className="px-3 py-2">{a.gaps}</td>
                    <td className="px-3 py-2">{a.referrals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-lg border bg-card p-4">
            <h3 className="mb-2 font-medium">Immunization</h3>
            <SimplePie data={pie} />
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="mb-2 font-medium">Visits Trend</h3>
            <TinyLine data={trend} />
          </div>
        </div>
      </section>
    </main>
  )
}
