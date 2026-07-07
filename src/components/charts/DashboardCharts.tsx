import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AnalyticsSummary } from "../../types";
import { Card } from "../ui/Card";

export function DashboardCharts({ analytics }: { analytics: AnalyticsSummary }) {
  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <Card className="p-5 xl:col-span-1">
        <p className="mb-4 text-sm font-bold text-slate-950">Tren Kualitas Udara 7 Hari</p>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.airQualityTrend}>
              <defs>
                <linearGradient id="aqi" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#18181b" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#18181b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area dataKey="aqi" stroke="#18181b" fill="url(#aqi)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="p-5">
        <p className="mb-4 text-sm font-bold text-slate-950">Laporan per Kategori</p>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.reportsByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="total" fill="#0f172a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="p-5">
        <p className="mb-4 text-sm font-bold text-slate-950">Traffic Density per Jam</p>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.trafficByHour}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="hour" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area dataKey="density" stroke="#3f3f46" fill="#e4e4e7" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
