import type { District, PublicFacility } from "../types";

export const mockDistricts: District[] = [
  { id: "D-01", name: "Bandung Wetan", totalSensors: 17, activeReports: 4, airQualityIndex: 62, trafficLevel: 64, floodRisk: "normal" },
  { id: "D-02", name: "Coblong", totalSensors: 23, activeReports: 7, airQualityIndex: 82, trafficLevel: 71, floodRisk: "warning" },
  { id: "D-03", name: "Sukajadi", totalSensors: 19, activeReports: 6, airQualityIndex: 74, trafficLevel: 91, floodRisk: "warning" },
  { id: "D-04", name: "Cidadap", totalSensors: 12, activeReports: 2, airQualityIndex: 56, trafficLevel: 48, floodRisk: "normal" },
  { id: "D-05", name: "Cicendo", totalSensors: 16, activeReports: 5, airQualityIndex: 70, trafficLevel: 78, floodRisk: "warning" },
  { id: "D-06", name: "Lengkong", totalSensors: 15, activeReports: 5, airQualityIndex: 68, trafficLevel: 69, floodRisk: "normal" },
  { id: "D-07", name: "Regol", totalSensors: 14, activeReports: 3, airQualityIndex: 66, trafficLevel: 63, floodRisk: "normal" },
  { id: "D-08", name: "Buahbatu", totalSensors: 20, activeReports: 6, airQualityIndex: 64, trafficLevel: 67, floodRisk: "warning" },
  { id: "D-09", name: "Kiaracondong", totalSensors: 18, activeReports: 8, airQualityIndex: 73, trafficLevel: 79, floodRisk: "warning" },
  { id: "D-10", name: "Gedebage", totalSensors: 21, activeReports: 11, airQualityIndex: 76, trafficLevel: 72, floodRisk: "critical" },
  { id: "D-11", name: "Antapani", totalSensors: 13, activeReports: 4, airQualityIndex: 58, trafficLevel: 61, floodRisk: "warning" },
  { id: "D-12", name: "Arcamanik", totalSensors: 11, activeReports: 2, airQualityIndex: 55, trafficLevel: 54, floodRisk: "normal" },
  { id: "D-13", name: "Ujungberung", totalSensors: 10, activeReports: 2, airQualityIndex: 52, trafficLevel: 46, floodRisk: "normal" },
  { id: "D-14", name: "Bojongloa Kaler", totalSensors: 9, activeReports: 5, airQualityIndex: 71, trafficLevel: 73, floodRisk: "warning" },
  { id: "D-15", name: "Andir", totalSensors: 12, activeReports: 4, airQualityIndex: 69, trafficLevel: 76, floodRisk: "warning" },
];

export const mockPublicFacilities: PublicFacility[] = [
  { id: "FAC-01", name: "RS Hasan Sadikin", type: "Hospital", district: "Sukajadi", latitude: -6.8983, longitude: 107.5981, status: "normal" },
  { id: "FAC-02", name: "Balai Kota Bandung", type: "Government", district: "Sumur Bandung", latitude: -6.9127, longitude: 107.6098, status: "normal" },
  { id: "FAC-03", name: "Terminal Cicaheum", type: "Transport", district: "Kiaracondong", latitude: -6.9047, longitude: 107.6565, status: "warning" },
  { id: "FAC-04", name: "Stadion GBLA", type: "Sport", district: "Gedebage", latitude: -6.9573, longitude: 107.7127, status: "normal" },
];
