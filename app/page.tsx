import Link from "next/link"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { OverviewCard } from "@/components/overview-card"
import { AlertsPanel } from "@/components/alerts-panel"
import { TinyLine, SimpleBar, SimplePie } from "@/components/charts"
import { Users, Home, Stethoscope, Baby, Syringe, Ambulance, AlertTriangle, Pill } from "lucide-react"

export default function Page() {
  // Mock data for presentation
  const trendData = [
    { name: "Jan", value: 120 },
    { name: "Feb", value: 150 },
    { name: "Mar", value: 180 },
    { name: "Apr", value: 160 },
    { name: "May", value: 200 },
    { name: "Jun", value: 220 },
  ]

  const barData = [
    { name: "Anemia", a: 32, b: 18 },
    { name: "Fever", a: 28, b: 12 },
    { name: "Malnutrition", a: 20, b: 10 },
    { name: "Hypertension", a: 14, b: 9 },
    { name: "Diarrhea", a: 12, b: 8 },
  ]

  const pieData = [
    { name: "Completed", value: 78 },
    { name: "Pending", value: 22 },
  ]

  const villages = [
    {
      id: "v1",
      name: "Greenfield",
      ashas: 5,
      families: 240,
      pregnant: 18,
      newborns: 7,
      u5: 62,
      highRisk: 6,
      anc: 82,
      imm: 76,
      referrals: 9,
    },
    {
      id: "v2",
      name: "Riverbend",
      ashas: 4,
      families: 180,
      pregnant: 12,
      newborns: 6,
      u5: 48,
      highRisk: 3,
      anc: 88,
      imm: 80,
      referrals: 6,
    },
  ]

  return (
    <main className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-balance">PHC Health Dashboard</h1>
        <p className="text-muted-foreground mt-1">Cluster overview • Drill down by village, ASHA, family, member</p>
      </header>

      <Breadcrumbs items={[{ label: "PHC" }]} />

      {/* Overview cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OverviewCard title="Total Population" value="12,540" icon={<Users className="h-5 w-5" />} />
        <OverviewCard title="Households" value="2,140" icon={<Home className="h-5 w-5" />} />
        <OverviewCard title="Active ASHAs" value="18" icon={<Stethoscope className="h-5 w-5" />} />
        <OverviewCard title="Pregnant Women" value="142" icon={<Baby className="h-5 w-5" />} />
        <OverviewCard title="Under-5 Children" value="1,186" icon={<Syringe className="h-5 w-5" />} />
        <OverviewCard title="Medicines (30d)" value="3,420" icon={<Pill className="h-5 w-5" />} />
        <OverviewCard title="Referrals (30d)" value="54" icon={<Ambulance className="h-5 w-5" />} />
        <OverviewCard title="High-Risk Cases" value="27" icon={<AlertTriangle className="h-5 w-5" />} />
      </section>

      {/* Main content grid */}
      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Villages table */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-card">
            <div className="flex items-center justify-between p-4">
              <h2 className="text-lg font-medium">Villages</h2>
              <span className="text-sm text-muted-foreground">PHC coverage</span>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-muted/40 text-muted-foreground">
                  <tr className="[&>th]:px-3 [&>th]:py-2 text-left">
                    <th>Village</th>
                    <th>ASHAs</th>
                    <th>Families</th>
                    <th>Pregnant</th>
                    <th>Newborns</th>
                    <th>0–5</th>
                    <th>High Risk</th>
                    <th>ANC %</th>
                    <th>Immun. %</th>
                    <th>Referrals</th>
                  </tr>
                </thead>
                <tbody>
                  {villages.map((v) => (
                    <tr key={v.id} className="border-t hover:bg-muted/30">
                      <td className="[&>a]:px-3 [&>a]:py-2">
                        <Link className="underline underline-offset-4" href={`/village/${v.id}`}>
                          {v.name}
                        </Link>
                      </td>
                      <td className="px-3 py-2">{v.ashas}</td>
                      <td className="px-3 py-2">{v.families}</td>
                      <td className="px-3 py-2">{v.pregnant}</td>
                      <td className="px-3 py-2">{v.newborns}</td>
                      <td className="px-3 py-2">{v.u5}</td>
                      <td className="px-3 py-2">{v.highRisk}</td>
                      <td className="px-3 py-2">{v.anc}%</td>
                      <td className="px-3 py-2">{v.imm}%</td>
                      <td className="px-3 py-2">{v.referrals}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div>
          <AlertsPanel
            items={[
              "3 pregnant women missed ANC this week",
              "5 children due for vaccination tomorrow",
              "2 referrals pending PHC follow-up",
            ]}
          />
        </div>

        {/* Charts */}
        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-2 font-medium">ANC Visits Trend</h3>
          <TinyLine data={trendData} />
        </div>
        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-2 font-medium">Top Referral Causes</h3>
          <SimpleBar data={barData} />
        </div>
        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-2 font-medium">Immunization Coverage</h3>
          <SimplePie data={pieData} />
        </div>
      </section>
    </main>
  )
}
