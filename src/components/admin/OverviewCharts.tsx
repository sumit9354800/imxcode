"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/Card";
import { formatINR } from "@/lib/utils";

type Day = { day: string; revenue: number; enquiries: number };

const compact = new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 });

function DayChart({
  days,
  field,
  title,
  color,
  format,
  summary,
}: {
  days: Day[];
  field: "revenue" | "enquiries";
  title: string;
  color: string;
  format: (value: number) => string;
  summary: string;
}) {
  return (
    <Card>
      <h2 className="text-sm font-semibold">{title}</h2>
      <p className="text-xs text-muted">{summary}</p>
      <div className="mt-4 h-52" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 208 }}>
          <BarChart data={days} margin={{ top: 4, right: 0, bottom: 0, left: 0 }} barCategoryGap="28%" accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <YAxis width={44} tickLine={false} axisLine={false} allowDecimals={false} tickFormatter={(v: number) => (field === "revenue" ? compact.format(v) : String(v))} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <Tooltip
              cursor={{ fill: "var(--surface)" }}
              formatter={(value) => [format(Number(value)), null]}
              separator=""
              contentStyle={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, boxShadow: "var(--shadow)", fontSize: 13, color: "var(--text)" }}
              itemStyle={{ color: "var(--text)" }}
              labelStyle={{ color: "var(--muted)" }}
            />
            <Bar dataKey={field} fill={color} radius={[4, 4, 0, 0]} maxBarSize={20} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {days.map((day) => (
            <tr key={day.day}>
              <th scope="row">{day.day}</th>
              <td>{format(day[field])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export default function OverviewCharts({ days }: { days: Day[] }) {
  const revenue = days.reduce((total, day) => total + day.revenue, 0);
  const enquiries = days.reduce((total, day) => total + day.enquiries, 0);

  return (
    <div className="mt-3 grid gap-3 lg:grid-cols-2">
      <DayChart days={days} field="revenue" title="Revenue per day" color="var(--brand)" format={formatINR} summary={`${formatINR(revenue)} in the last 14 days`} />
      <DayChart days={days} field="enquiries" title="Enquiries per day" color="var(--muted)" format={(n) => `${n} ${n === 1 ? "enquiry" : "enquiries"}`} summary={`${enquiries} in the last 14 days`} />
    </div>
  );
}
