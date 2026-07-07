import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ReportsTable } from "../components/tables/ReportsTable";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { Drawer } from "../components/ui/Drawer";
import { Input } from "../components/ui/Input";
import { PageHeader } from "../components/ui/PageHeader";
import { Select } from "../components/ui/Select";
import { getReports } from "../services/reportService";
import type { Report } from "../types";

export function ReportsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [priority, setPriority] = useState("all");
  const [selected, setSelected] = useState<Report | null>(null);
  const reports = useQuery({ queryKey: ["reports"], queryFn: getReports });
  const categories = Array.from(new Set((reports.data ?? []).map((report) => report.category)));
  const filtered = useMemo(
    () =>
      (reports.data ?? []).filter((report) => {
        const matchSearch = `${report.title} ${report.locationName} ${report.district}`.toLowerCase().includes(search.toLowerCase());
        return matchSearch && (category === "all" || report.category === category) && (priority === "all" || report.priority === priority);
      }),
    [category, priority, reports.data, search],
  );

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Citizen Reports" title="Laporan Warga" description="Laporan warga dipetakan berdasarkan kategori, status, prioritas, dan kecamatan." />
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5"><p className="text-sm text-slate-500">Open</p><p className="mt-2 text-3xl font-bold">{(reports.data ?? []).filter((r) => r.status === "open").length}</p></Card>
        <Card className="p-5"><p className="text-sm text-slate-500">In Progress</p><p className="mt-2 text-3xl font-bold">{(reports.data ?? []).filter((r) => r.status === "in_progress").length}</p></Card>
        <Card className="p-5"><p className="text-sm text-slate-500">Resolved</p><p className="mt-2 text-3xl font-bold">{(reports.data ?? []).filter((r) => r.status === "resolved").length}</p></Card>
      </div>
      <Card className="grid gap-3 p-5 md:grid-cols-3">
        <Input placeholder="Search laporan/lokasi" value={search} onChange={(event) => setSearch(event.target.value)} />
        <Select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">Semua Kategori</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
        <Select value={priority} onChange={(event) => setPriority(event.target.value)}>
          <option value="all">Semua Prioritas</option>
          <option value="urgent">Urgent</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </Select>
      </Card>
      <ReportsTable reports={filtered} onSelect={setSelected} />
      <Drawer title="Report Detail" open={Boolean(selected)} onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-4">
            <p className="text-lg font-bold text-slate-950">{selected.title}</p>
            <p className="text-sm text-slate-500">{selected.description}</p>
            <div className="flex gap-2"><Badge value={selected.status} /><Badge value={selected.priority} /></div>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Kategori</dt><dd className="font-semibold">{selected.category}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Lokasi</dt><dd className="font-semibold">{selected.locationName}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Kecamatan</dt><dd className="font-semibold">{selected.district}</dd></div>
            </dl>
          </div>
        )}
      </Drawer>
    </div>
  );
}
