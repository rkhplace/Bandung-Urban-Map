import { useQuery } from "@tanstack/react-query";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { getDistricts } from "../services/districtService";

export function DistrictsPage() {
  const districts = useQuery({ queryKey: ["districts"], queryFn: getDistricts });
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Districts" title="Kecamatan Intelligence Cards" description="Ringkasan sensor, laporan aktif, AQI, traffic level, dan flood risk per kecamatan." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(districts.data ?? []).map((district) => (
          <Card key={district.id} className="p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold text-slate-950">{district.name}</p>
                <p className="text-sm text-slate-500">{district.totalSensors} sensors | {district.activeReports} active reports</p>
              </div>
              <Badge value={district.floodRisk} />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">AQI</p><p className="font-bold">{district.airQualityIndex}</p></div>
              <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">Traffic</p><p className="font-bold">{district.trafficLevel}%</p></div>
              <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">Reports</p><p className="font-bold">{district.activeReports}</p></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
