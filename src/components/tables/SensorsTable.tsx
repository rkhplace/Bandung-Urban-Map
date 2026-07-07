import type { Sensor } from "../../types";
import { formatDateTime } from "../../utils/format";
import { Badge } from "../ui/Badge";
import { Table } from "../ui/Table";

export function SensorsTable({
  sensors,
  onSelect,
}: {
  sensors: Sensor[];
  onSelect?: (sensor: Sensor) => void;
}) {
  return (
    <Table headers={["ID", "Nama Sensor", "Tipe", "Lokasi", "Status", "Nilai", "Update"]}>
      {sensors.map((sensor) => (
        <tr
          key={sensor.id}
          className="cursor-pointer transition hover:bg-slate-50"
          onClick={() => onSelect?.(sensor)}
        >
          <td className="px-4 py-3 font-bold text-slate-800">{sensor.id}</td>
          <td className="px-4 py-3 text-slate-700">{sensor.name}</td>
          <td className="px-4 py-3 text-slate-600">{sensor.type}</td>
          <td className="px-4 py-3 text-slate-600">{sensor.locationName}</td>
          <td className="px-4 py-3"><Badge value={sensor.status} /></td>
          <td className="px-4 py-3 font-semibold text-slate-800">{sensor.value} {sensor.unit}</td>
          <td className="px-4 py-3 text-slate-500">{formatDateTime(sensor.lastUpdate)}</td>
        </tr>
      ))}
    </Table>
  );
}
