import { Breadcrumbs } from "@/components/breadcrumbs"
import { OverviewCard } from "@/components/overview-card"
import { Users, CalendarDays, Tags } from "lucide-react"
import Link from "next/link"

export default function FamilyPage({ params }: { params: { id: string } }) {
  const members = [
    {
      id: "m1",
      name: "Anita",
      age: 26,
      gender: "F",
      status: "Pregnant",
      highRisk: "Yes",
      last: "2025-09-18",
      concerns: "Anemia",
    },
    { id: "m2", name: "Ravi", age: 30, gender: "M", status: "-", highRisk: "No", last: "2025-09-18", concerns: "-" },
    {
      id: "m3",
      name: "Meera",
      age: 2,
      gender: "F",
      status: "Child",
      highRisk: "No",
      last: "2025-09-10",
      concerns: "Immunization due",
    },
  ]
  const timeline = [
    { date: "2025-09-20", info: "Home visit completed" },
    { date: "2025-09-12", info: "ANC counsel & IFA provided" },
    { date: "2025-09-05", info: "Referral raised to PHC" },
  ]

  return (
    <main className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-balance">Family Overview</h1>
        <p className="text-muted-foreground mt-1">Family ID: {params.id}</p>
      </header>

      <Breadcrumbs
        items={[
          { label: "PHC", href: "/" },
          { label: "Village", href: "/village/v1" },
          { label: "ASHA", href: "/asha/a1" },
          { label: "Family" },
        ]}
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <OverviewCard title="Family Size" value={members.length} icon={<Users className="h-5 w-5" />} />
        <OverviewCard title="Last Visit" value="2025-09-20" icon={<CalendarDays className="h-5 w-5" />} />
        <OverviewCard title="Tags" value="Pregnant, Child" icon={<Tags className="h-5 w-5" />} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border bg-card">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-lg font-medium">Members</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr className="[&>th]:px-3 [&>th]:py-2 text-left">
                  <th>Member</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Status</th>
                  <th>High Risk</th>
                  <th>Last Update</th>
                  <th>Concerns</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m.id} className="border-t hover:bg-muted/30">
                    <td className="px-3 py-2">
                      <Link className="underline underline-offset-4" href={`/member/${m.id}`}>
                        {m.name}
                      </Link>
                    </td>
                    <td className="px-3 py-2">{m.age}</td>
                    <td className="px-3 py-2">{m.gender}</td>
                    <td className="px-3 py-2">{m.status}</td>
                    <td className="px-3 py-2">{m.highRisk}</td>
                    <td className="px-3 py-2">{m.last}</td>
                    <td className="px-3 py-2">{m.concerns}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-2 font-medium">Family Timeline</h3>
          <ol className="grid gap-3 text-sm">
            {timeline.map((t, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <div>
                  <div className="font-medium">{t.date}</div>
                  <div className="text-muted-foreground">{t.info}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
