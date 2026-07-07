import type { Report } from "../../types";
import { formatDateTime } from "../../utils/format";
import { Badge } from "../ui/Badge";
import { Table } from "../ui/Table";

export function ReportsTable({
  reports,
  onSelect,
}: {
  reports: Report[];
  onSelect?: (report: Report) => void;
}) {
  return (
    <Table headers={["ID", "Lokasi", "Kecamatan", "Kategori", "Status", "Waktu", "Prioritas"]}>
      {reports.map((report) => (
        <tr
          key={report.id}
          className="cursor-pointer transition hover:bg-slate-50"
          onClick={() => onSelect?.(report)}
        >
          <td className="px-4 py-3 font-bold text-slate-800">{report.id}</td>
          <td className="px-4 py-3 text-slate-600">{report.locationName}</td>
          <td className="px-4 py-3 text-slate-600">{report.district}</td>
          <td className="px-4 py-3 text-slate-600">{report.category}</td>
          <td className="px-4 py-3"><Badge value={report.status} /></td>
          <td className="px-4 py-3 text-slate-500">{formatDateTime(report.createdAt)}</td>
          <td className="px-4 py-3"><Badge value={report.priority} /></td>
        </tr>
      ))}
    </Table>
  );
}
