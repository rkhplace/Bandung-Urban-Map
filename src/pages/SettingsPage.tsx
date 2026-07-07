import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { PageHeader } from "../components/ui/PageHeader";
import { Select } from "../components/ui/Select";

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Settings" title="Platform Configuration" description="Konfigurasi konsep untuk integrasi API, layer peta, alert threshold, dan operasional dashboard." />
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="space-y-4 p-5">
          <p className="text-sm font-bold text-slate-950">API Integration</p>
          <Input value="https://api.example.local" readOnly />
          <Input value="/api/v1/sensors" readOnly />
          <Input value="/api/v1/reports" readOnly />
        </Card>
        <Card className="space-y-4 p-5">
          <p className="text-sm font-bold text-slate-950">Map & Alert Threshold</p>
          <Select defaultValue="osm"><option value="osm">OpenStreetMap Tile</option></Select>
          <Input value="AQI Warning >= 75" readOnly />
          <Input value="Flood Critical >= 120 cm" readOnly />
        </Card>
      </div>
    </div>
  );
}
