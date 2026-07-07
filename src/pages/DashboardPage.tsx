import { useQuery } from "@tanstack/react-query";
import { Activity, AlertTriangle, CloudSun, RadioTower, Waves } from "lucide-react";
import { useState } from "react";
import { DashboardCharts } from "../components/charts/DashboardCharts";
import { InsightPanel } from "../components/dashboard/InsightPanel";
import { BandungMap, type MapSelection } from "../components/map/BandungMap";
import { MapDetailPanel } from "../components/map/MapDetailPanel";
import { ReportsTable } from "../components/tables/ReportsTable";
import { Card } from "../components/ui/Card";
import { LoadingSkeleton } from "../components/ui/LoadingSkeleton";
import { PageHeader } from "../components/ui/PageHeader";
import { StatCard } from "../components/ui/StatCard";
import { getAnalyticsSummary, getFloodRiskAreas } from "../services/analyticsService";
import { getPublicFacilities } from "../services/districtService";
import { getReports } from "../services/reportService";
import { getSensors } from "../services/sensorService";

const allLayers = {
  air: true,
  floodSensors: true,
  reports: true,
  floodAreas: true,
  facilities: true,
  traffic: true,
};

export function DashboardPage() {
  const [selected, setSelected] = useState<MapSelection | null>(null);
  const analytics = useQuery({ queryKey: ["analytics"], queryFn: getAnalyticsSummary });
  const sensors = useQuery({ queryKey: ["sensors"], queryFn: getSensors });
  const reports = useQuery({ queryKey: ["reports"], queryFn: getReports });
  const floodAreas = useQuery({ queryKey: ["flood-areas"], queryFn: getFloodRiskAreas });
  const facilities = useQuery({ queryKey: ["facilities"], queryFn: getPublicFacilities });

  if (analytics.isLoading || sensors.isLoading || reports.isLoading || floodAreas.isLoading) {
    return <LoadingSkeleton className="h-[720px]" />;
  }

  if (!analytics.data || !sensors.data || !reports.data || !floodAreas.data) {
    return <p className="text-sm text-red-600">Gagal memuat data dashboard.</p>;
  }

  const kpis = analytics.data.kpis;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Smart City Geospatial Dashboard"
        title="Bandung Urban Intelligence Dashboard"
        description="Command dashboard untuk memantau sensor kota, laporan warga, risiko banjir, kualitas udara, dan kepadatan lalu lintas Bandung."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Sensor Aktif" value={kpis.activeSensors} trend="+12 sensor minggu ini" icon={RadioTower} />
        <StatCard label="Laporan Warga Hari Ini" value={kpis.reportsToday} trend="18 butuh tindak lanjut" icon={AlertTriangle} />
        <StatCard label="Area Risiko Banjir" value={kpis.floodRiskAreas} trend="1 area kritikal" icon={Waves} />
        <StatCard label="Rata-rata Kualitas Udara" value={`${kpis.averageAirQuality} AQI`} trend="-4% dari kemarin" icon={CloudSun} />
        <StatCard label="Kepadatan Lalu Lintas" value={`${kpis.trafficDensity}%`} trend="puncak 18.00" icon={Activity} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Card className="overflow-hidden p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-950">Main Map Preview</p>
              <p className="text-xs text-slate-500">Sensor, laporan warga, area risiko banjir, dan fasilitas publik.</p>
            </div>
          </div>
          <div className="h-[470px] rounded-xl">
            <BandungMap
              sensors={sensors.data}
              reports={reports.data}
              floodAreas={floodAreas.data}
              facilities={facilities.data ?? []}
              layers={allLayers}
              onSelect={setSelected}
            />
          </div>
        </Card>
        <MapDetailPanel item={selected} />
      </div>
      <DashboardCharts analytics={analytics.data} />
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <p className="mb-4 text-sm font-bold text-slate-950">Recent Reports</p>
          <ReportsTable reports={reports.data.slice(0, 6)} />
        </Card>
        <InsightPanel insights={analytics.data.insights} />
      </div>
    </div>
  );
}
