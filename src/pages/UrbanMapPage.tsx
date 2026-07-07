import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { BandungMap, type MapSelection } from "../components/map/BandungMap";
import { BandungCesiumTwin } from "../components/map/BandungCesiumTwin";
import { MapDetailPanel } from "../components/map/MapDetailPanel";
import { MapLayerControl, type MapLayers } from "../components/map/MapLayerControl";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { getAnalyticsSummary, getFloodRiskAreas } from "../services/analyticsService";
import { getDistricts, getPublicFacilities } from "../services/districtService";
import { getReports } from "../services/reportService";
import { getSensors } from "../services/sensorService";
import { useMapFilterStore } from "../store/useMapFilterStore";

export function UrbanMapPage() {
  const [layers, setLayers] = useState<MapLayers>({
    air: true,
    floodSensors: true,
    reports: true,
    floodAreas: true,
    facilities: true,
    traffic: true,
  });
  const [mapMode, setMapMode] = useState<"2d" | "3d">("2d");
  const [selected, setSelected] = useState<MapSelection | null>(null);
  const filters = useMapFilterStore();
  const sensors = useQuery({ queryKey: ["sensors"], queryFn: getSensors });
  const reports = useQuery({ queryKey: ["reports"], queryFn: getReports });
  const floodAreas = useQuery({ queryKey: ["flood-areas"], queryFn: getFloodRiskAreas });
  const facilities = useQuery({ queryKey: ["facilities"], queryFn: getPublicFacilities });
  const districts = useQuery({ queryKey: ["districts"], queryFn: getDistricts });
  useQuery({ queryKey: ["analytics"], queryFn: getAnalyticsSummary });

  const filteredSensors = useMemo(
    () =>
      (sensors.data ?? []).filter((sensor) => {
        const matchSearch = `${sensor.name} ${sensor.locationName} ${sensor.district}`.toLowerCase().includes(filters.search.toLowerCase());
        const matchStatus = filters.status === "all" || sensor.status === filters.status;
        const matchDistrict = filters.district === "all" || sensor.district === filters.district;
        return matchSearch && matchStatus && matchDistrict;
      }),
    [filters.district, filters.search, filters.status, sensors.data],
  );

  const filteredReports = (reports.data ?? []).filter(
    (report) => filters.district === "all" || report.district === filters.district,
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[250px_minmax(0,1fr)_310px]">
        <Card className="max-h-[calc(100vh-112px)] space-y-4 overflow-y-auto p-4">
          <div>
            <p className="mb-2 text-sm font-bold text-slate-950">Map Mode</p>
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/70 bg-white/42 p-1 shadow-inner shadow-white/55 backdrop-blur-xl">
              <button
                className={`rounded-xl px-3 py-2 text-sm font-bold transition ${mapMode === "2d" ? "bg-white/86 text-zinc-950 shadow-sm" : "text-zinc-500"}`}
                onClick={() => setMapMode("2d")}
              >
                2D Map
              </button>
              <button
                className={`rounded-xl px-3 py-2 text-sm font-bold transition ${mapMode === "3d" ? "bg-zinc-950 text-white shadow-sm" : "text-zinc-500"}`}
                onClick={() => setMapMode("3d")}
              >
                3D Twin
              </button>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-bold text-slate-950">Filter Data</p>
            <Input placeholder="Cari lokasi/kecamatan" value={filters.search} onChange={(event) => filters.setSearch(event.target.value)} />
          </div>
          <Select value={filters.district} onChange={(event) => filters.setDistrict(event.target.value)}>
            <option value="all">Semua Kecamatan</option>
            {(districts.data ?? []).map((district) => (
              <option key={district.id} value={district.name}>{district.name}</option>
            ))}
          </Select>
          <Select value={filters.status} onChange={(event) => filters.setStatus(event.target.value as typeof filters.status)}>
            <option value="all">Semua Status</option>
            <option value="normal">Normal</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </Select>
          <Input type="datetime-local" />
          <Button variant="secondary" className="w-full" onClick={filters.reset}>Reset Filter</Button>
          <MapLayerControl layers={layers} onChange={setLayers} />
        </Card>
        <Card className="overflow-hidden p-3">
          <div className="h-[calc(100vh-112px)] min-h-[560px] rounded-2xl">
            {mapMode === "2d" ? (
              <BandungMap
                sensors={filteredSensors}
                reports={filteredReports}
                floodAreas={floodAreas.data ?? []}
                facilities={facilities.data ?? []}
                layers={layers}
                onSelect={setSelected}
              />
            ) : (
              <BandungCesiumTwin
                sensors={filteredSensors}
                reports={filteredReports}
                floodAreas={floodAreas.data ?? []}
                facilities={facilities.data ?? []}
                layers={layers}
              />
            )}
          </div>
        </Card>
        <MapDetailPanel item={selected} />
      </div>
    </div>
  );
}
