"use client"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts"

type BasicDatum = { name: string; value: number }
type SeriesDatum = { name: string; a?: number; b?: number }

export function TinyLine({ data, stroke = "oklch(var(--ring))" }: { data: BasicDatum[]; stroke?: string }) {
  return (
    <div className="h-60">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="oklch(var(--input))" strokeDasharray="3 3" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Bar dataKey="value" fill="oklch(var(--color-chart-1))" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SimpleBar({ data }: { data: SeriesDatum[] }) {
  return (
    <div className="h-60">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="oklch(var(--input))" strokeDasharray="3 3" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Bar dataKey="a" fill="oklch(var(--color-chart-1))" radius={[6, 6, 0, 0]} />
          <Bar dataKey="b" fill="oklch(var(--color-chart-2))" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SimplePie({ data, colors }: { data: BasicDatum[]; colors?: string[] }) {
  const palette = colors ?? [
    "oklch(var(--color-chart-1))",
    "oklch(var(--color-chart-2))",
    "oklch(var(--color-chart-3))",
  ]
  return (
    <div className="h-60">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip />
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
            {data.map((_, idx) => (
              <Cell key={idx} fill={palette[idx % palette.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}