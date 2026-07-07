import { Popup } from "react-leaflet";
import { Badge } from "../ui/Badge";

export function MapPopup({
  title,
  subtitle,
  status,
  meta,
}: {
  title: string;
  subtitle: string;
  status: string;
  meta: string;
}) {
  return (
    <Popup>
      <div className="min-w-48">
        <p className="font-bold text-slate-950">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Badge value={status} />
          <span className="text-xs font-semibold text-slate-500">{meta}</span>
        </div>
      </div>
    </Popup>
  );
}
