import type { FloodRiskArea } from "../types";

export const mockFloodAreas: FloodRiskArea[] = [
  { id: "FLD-01", name: "Koridor Gedebage Selatan", district: "Gedebage", riskLevel: "critical", coordinates: [[-6.951, 107.686], [-6.943, 107.687], [-6.939, 107.702], [-6.949, 107.709], [-6.956, 107.699]], affectedPopulation: 18400, lastUpdate: "2026-07-06T16:20:00+07:00" },
  { id: "FLD-02", name: "Cekungan Buah Batu", district: "Buahbatu", riskLevel: "warning", coordinates: [[-6.950, 107.626], [-6.940, 107.627], [-6.936, 107.639], [-6.946, 107.646], [-6.954, 107.637]], affectedPopulation: 9200, lastUpdate: "2026-07-06T15:55:00+07:00" },
  { id: "FLD-03", name: "Antapani Drainage Basin", district: "Antapani", riskLevel: "warning", coordinates: [[-6.920, 107.655], [-6.909, 107.656], [-6.907, 107.669], [-6.917, 107.675], [-6.925, 107.664]], affectedPopulation: 7100, lastUpdate: "2026-07-06T15:40:00+07:00" },
];
