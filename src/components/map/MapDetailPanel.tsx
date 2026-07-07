import { Line, LineChart, ResponsiveContainer } from "recharts";
import type { FloodRiskArea, Report, Sensor } from "../../types";
import { formatDateTime } from "../../utils/format";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

type DetailItem =
  | { kind: "sensor"; data: Sensor }
  | { kind: "report"; data: Report }
  | { kind: "flood"; data: FloodRiskArea };

export function MapDetailPanel({ item }: { item: DetailItem | null }) {
  if (!item) {
    return (
      <Card className="min-h-[calc(100vh-112px)] p-5">
        <p className="text-sm font-bold text-slate-950">Detail Panel</p>
        <p className="mt-2 text-sm text-slate-500">Klik marker atau polygon untuk melihat status lokasi.</p>
      </Card>
    );
  }

  const title =
    item.kind === "sensor" ? item.data.name : item.kind === "report" ? item.data.title : item.data.name;
  const status =
    item.kind === "report"
      ? item.data.status
      : item.kind === "flood"
        ? item.data.riskLevel
        : item.data.status;
  const coordinate =
    item.kind === "flood"
      ? item.data.coordinates[0]
      : [item.data.latitude, item.data.longitude];
  const history =
    item.kind === "sensor"
      ? item.data.history.map((value, index) => ({ index, value }))
      : [22, 28, 24, 31, 37, 34, 42].map((value, index) => ({ index, value }));

  return (
    <Card className="min-h-[calc(100vh-112px)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-950">{title}</p>
          <p className="mt-1 text-xs text-slate-500">
            {item.data.district} | {coordinate[0].toFixed(4)}, {coordinate[1].toFixed(4)}
          </p>
        </div>
        <Badge value={status} />
      </div>
      <div className="mt-4 h-24">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <Line dataKey="value" type="monotone" stroke="#18181b" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Update terakhir</dt>
          <dd className="font-semibold text-slate-800">
            {formatDateTime(item.kind === "report" ? item.data.createdAt : item.data.lastUpdate)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Rekomendasi</dt>
          <dd className="max-w-44 text-right font-semibold text-slate-800">
            {status === "critical" ? "Dispatch tim lapangan dan eskalasi command center." : "Pantau tren dan jadwalkan inspeksi rutin."}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
