import { MapContainer, Polygon, TileLayer } from "react-leaflet";
import type { FloodRiskArea, PublicFacility, Report, Sensor } from "../../types";
import { MapMarker } from "./MapMarker";
import { MapPopup } from "./MapPopup";
import type { MapLayers } from "./MapLayerControl";

export type MapSelection =
  | { kind: "sensor"; data: Sensor }
  | { kind: "report"; data: Report }
  | { kind: "flood"; data: FloodRiskArea };

const polygonColors = {
  normal: "#10b981",
  warning: "#f59e0b",
  critical: "#ef4444",
};

export function BandungMap({
  sensors,
  reports,
  floodAreas,
  facilities = [],
  layers,
  onSelect,
}: {
  sensors: Sensor[];
  reports: Report[];
  floodAreas: FloodRiskArea[];
  facilities?: PublicFacility[];
  layers: MapLayers;
  onSelect?: (item: MapSelection) => void;
}) {
  const visibleSensors = sensors.filter((sensor) => {
    if (sensor.type === "Air Quality") return layers.air;
    if (sensor.type === "Flood Sensor") return layers.floodSensors;
    if (sensor.type === "Traffic Sensor") return layers.traffic;
    return true;
  });

  return (
    <MapContainer center={[-6.9175, 107.6191]} zoom={12} scrollWheelZoom className="min-h-[420px]">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {visibleSensors.map((sensor) => (
        <MapMarker
          key={sensor.id}
          latitude={sensor.latitude}
          longitude={sensor.longitude}
          status={sensor.status}
          onClick={() => onSelect?.({ kind: "sensor", data: sensor })}
        >
          <MapPopup title={sensor.name} subtitle={`${sensor.type} | ${sensor.district}`} status={sensor.status} meta={`${sensor.value} ${sensor.unit}`} />
        </MapMarker>
      ))}
      {layers.reports &&
        reports.map((report) => (
          <MapMarker
            key={report.id}
            latitude={report.latitude}
            longitude={report.longitude}
            status="report"
            onClick={() => onSelect?.({ kind: "report", data: report })}
          >
            <MapPopup title={report.title} subtitle={`${report.category} | ${report.district}`} status={report.status} meta={report.priority} />
          </MapMarker>
        ))}
      {layers.facilities &&
        facilities.map((facility) => (
          <MapMarker key={facility.id} latitude={facility.latitude} longitude={facility.longitude} status="facility">
            <MapPopup title={facility.name} subtitle={`${facility.type} | ${facility.district}`} status={facility.status} meta="Facility" />
          </MapMarker>
        ))}
      {layers.floodAreas &&
        floodAreas.map((area) => (
          <Polygon
            key={area.id}
            positions={area.coordinates}
            pathOptions={{
              color: polygonColors[area.riskLevel],
              fillColor: polygonColors[area.riskLevel],
              fillOpacity: 0.22,
              weight: 2,
            }}
            eventHandlers={{ click: () => onSelect?.({ kind: "flood", data: area }) }}
          />
        ))}
    </MapContainer>
  );
}
