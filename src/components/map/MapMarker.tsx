import L from "leaflet";
import { Marker } from "react-leaflet";
import type { ReactNode } from "react";
import type { Status } from "../../types";

const icon = (status: Status | "report" | "facility") =>
  L.divIcon({
    className: "",
    html: `<div class="city-marker city-marker-${status}" style="width:18px;height:18px"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

export function MapMarker({
  latitude,
  longitude,
  status,
  children,
  onClick,
}: {
  latitude: number;
  longitude: number;
  status: Status | "report" | "facility";
  children?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Marker position={[latitude, longitude]} icon={icon(status)} eventHandlers={{ click: onClick }}>
      {children}
    </Marker>
  );
}
