import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DashboardCharts } from "../components/charts/DashboardCharts";
import { InsightPanel } from "../components/dashboard/InsightPanel";
import { Card } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { getAnalyticsSummary } from "../services/analyticsService";

export function AnalyticsPage() {
  const analytics = useQuery({ queryKey: ["analytics"], queryFn: getAnalyticsSummary });
  if (!analytics.data) return null;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Analytics" title="Urban Intelligence Analytics" description="Tren kualitas udara, laporan warga, distribusi status sensor, dan perbandingan district risk score." />
      <DashboardCharts analytics={analytics.data} />
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-5">
          <p className="mb-4 text-sm font-bold text-slate-950">Distribusi Status Sensor</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.data.sensorStatusDistribution} dataKey="total" nameKey="status" fill="#18181b" label />
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <p className="mb-4 text-sm font-bold text-slate-950">District Risk Score</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.data.districtRiskScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="district" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#0f172a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <InsightPanel insights={analytics.data.insights} />
    </div>
  );
}
