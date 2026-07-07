import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { SensorsTable } from "../components/tables/SensorsTable";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { Drawer } from "../components/ui/Drawer";
import { Input } from "../components/ui/Input";
import { PageHeader } from "../components/ui/PageHeader";
import { Select } from "../components/ui/Select";
import { getSensors } from "../services/sensorService";
import type { Sensor } from "../types";

export function SensorsPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<Sensor | null>(null);
  const sensors = useQuery({ queryKey: ["sensors"], queryFn: getSensors });

  const filtered = useMemo(
    () =>
      (sensors.data ?? []).filter((sensor) => {
        const matchSearch = `${sensor.name} ${sensor.locationName} ${sensor.district}`.toLowerCase().includes(search.toLowerCase());
        return matchSearch && (type === "all" || sensor.type === type) && (status === "all" || sensor.status === status);
      }),
    [search, sensors.data, status, type],
  );

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Sensors" title="Urban Sensor Registry" description="Monitoring sensor kualitas udara, banjir, traffic, noise, energi, dan cuaca." />
      <Card className="grid gap-3 p-5 md:grid-cols-3">
        <Input placeholder="Search sensor/lokasi" value={search} onChange={(event) => setSearch(event.target.value)} />
        <Select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="all">Semua Tipe</option>
          {["Air Quality", "Flood Sensor", "Traffic Sensor", "Noise Sensor", "Energy Sensor", "Weather Sensor"].map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </Select>
        <Select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">Semua Status</option>
          <option value="normal">Normal</option>
          <option value="warning">Warning</option>
          <option value="critical">Critical</option>
        </Select>
      </Card>
      <SensorsTable sensors={filtered} onSelect={setSelected} />
      <Drawer title="Sensor Detail" open={Boolean(selected)} onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-5">
            <div>
              <p className="text-lg font-bold text-slate-950">{selected.name}</p>
              <p className="mt-1 text-sm text-slate-500">{selected.locationName}, {selected.district}</p>
            </div>
            <Badge value={selected.status} />
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-3xl font-bold text-slate-950">{selected.value} {selected.unit}</p>
              <p className="text-sm text-slate-500">{selected.type}</p>
            </div>
            <div className="h-48 rounded-xl border border-slate-200 p-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selected.history.map((value, index) => ({ index, value }))}>
                  <Line dataKey="value" stroke="#18181b" strokeWidth={3} dot />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
