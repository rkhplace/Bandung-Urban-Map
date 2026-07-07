export type Status = "normal" | "warning" | "critical";
export type ReportStatus = "open" | "in_progress" | "resolved";
export type Priority = "low" | "medium" | "high" | "urgent";
export type SensorType =
  | "Air Quality"
  | "Flood Sensor"
  | "Traffic Sensor"
  | "Noise Sensor"
  | "Energy Sensor"
  | "Weather Sensor";

export interface Sensor {
  id: string;
  name: string;
  type: SensorType;
  district: string;
  locationName: string;
  latitude: number;
  longitude: number;
  status: Status;
  value: number;
  unit: string;
  lastUpdate: string;
  history: number[];
}

export interface Report {
  id: string;
  title: string;
  category: string;
  district: string;
  locationName: string;
  latitude: number;
  longitude: number;
  status: ReportStatus;
  priority: Priority;
  createdAt: string;
  description: string;
}

export interface FloodRiskArea {
  id: string;
  name: string;
  district: string;
  riskLevel: Status;
  coordinates: [number, number][];
  affectedPopulation: number;
  lastUpdate: string;
}

export interface District {
  id: string;
  name: string;
  totalSensors: number;
  activeReports: number;
  airQualityIndex: number;
  trafficLevel: number;
  floodRisk: Status;
}

export interface PublicFacility {
  id: string;
  name: string;
  type: string;
  district: string;
  latitude: number;
  longitude: number;
  status: Status;
}

export interface OsmBuilding {
  id: string;
  name: string;
  buildingType: string;
  height: number;
  coordinates: [number, number][];
}

export interface AnalyticsSummary {
  kpis: {
    activeSensors: number;
    reportsToday: number;
    floodRiskAreas: number;
    averageAirQuality: number;
    trafficDensity: number;
  };
  airQualityTrend: { day: string; aqi: number }[];
  reportsByCategory: { category: string; total: number }[];
  trafficByHour: { hour: string; density: number }[];
  sensorStatusDistribution: { status: string; total: number }[];
  districtRiskScores: { district: string; score: number }[];
  insights: string[];
}
