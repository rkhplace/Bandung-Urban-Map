import { Button } from "../ui/Button";

export interface MapLayers {
  air: boolean;
  floodSensors: boolean;
  reports: boolean;
  floodAreas: boolean;
  facilities: boolean;
  traffic: boolean;
}

const labels: { key: keyof MapLayers; label: string }[] = [
  { key: "air", label: "Sensor Kualitas Udara" },
  { key: "floodSensors", label: "Sensor Banjir" },
  { key: "reports", label: "Laporan Warga" },
  { key: "floodAreas", label: "Area Risiko Banjir" },
  { key: "facilities", label: "Fasilitas Publik" },
  { key: "traffic", label: "Traffic Hotspot" },
];

export function MapLayerControl({
  layers,
  onChange,
}: {
  layers: MapLayers;
  onChange: (layers: MapLayers) => void;
}) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-bold text-slate-950">Layer Control</p>
      {labels.map((item) => (
        <label key={item.key} className="flex items-center justify-between gap-3 text-sm text-slate-600">
          <span>{item.label}</span>
          <input
            type="checkbox"
            checked={layers[item.key]}
            onChange={(event) => onChange({ ...layers, [item.key]: event.target.checked })}
            className="h-4 w-4 accent-zinc-950"
          />
        </label>
      ))}
      <Button
        variant="secondary"
        className="w-full py-1.5"
        onClick={() =>
          onChange({
            air: true,
            floodSensors: true,
            reports: true,
            floodAreas: true,
            facilities: true,
            traffic: true,
          })
        }
      >
        Reset Layer
      </Button>
    </div>
  );
}
