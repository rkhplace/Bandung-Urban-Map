import type { AnalyticsSummary } from "../types";

export const mockAnalytics: AnalyticsSummary = {
  kpis: {
    activeSensors: 210,
    reportsToday: 48,
    floodRiskAreas: 3,
    averageAirQuality: 68,
    trafficDensity: 73,
  },
  airQualityTrend: [
    { day: "Sen", aqi: 59 },
    { day: "Sel", aqi: 62 },
    { day: "Rab", aqi: 65 },
    { day: "Kam", aqi: 64 },
    { day: "Jum", aqi: 71 },
    { day: "Sab", aqi: 76 },
    { day: "Min", aqi: 68 },
  ],
  reportsByCategory: [
    { category: "Kemacetan", total: 14 },
    { category: "Banjir", total: 9 },
    { category: "Jalan rusak", total: 7 },
    { category: "Sampah", total: 6 },
    { category: "Lampu mati", total: 5 },
    { category: "Drainase", total: 4 },
  ],
  trafficByHour: [
    { hour: "06", density: 42 },
    { hour: "08", density: 78 },
    { hour: "10", density: 55 },
    { hour: "12", density: 63 },
    { hour: "14", density: 69 },
    { hour: "16", density: 82 },
    { hour: "18", density: 92 },
    { hour: "20", density: 61 },
  ],
  sensorStatusDistribution: [
    { status: "Normal", total: 146 },
    { status: "Warning", total: 48 },
    { status: "Critical", total: 16 },
  ],
  districtRiskScores: [
    { district: "Gedebage", score: 88 },
    { district: "Sukajadi", score: 77 },
    { district: "Kiaracondong", score: 74 },
    { district: "Coblong", score: 72 },
    { district: "Buahbatu", score: 66 },
    { district: "Antapani", score: 61 },
  ],
  insights: [
    "Area Pasteur berpotensi mengalami kepadatan tinggi pukul 17.00-19.00.",
    "Kualitas udara Dago menurun 12% dibanding kemarin.",
    "Wilayah Gedebage memiliki peningkatan laporan banjir dalam 24 jam terakhir.",
    "Koridor Kiaracondong perlu pengaturan sinyal adaptif saat jam pulang kerja.",
  ],
};
