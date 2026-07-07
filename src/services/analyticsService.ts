import { mockAnalytics } from "../data/mockAnalytics";
import { mockFloodAreas } from "../data/mockFloodAreas";
import type { AnalyticsSummary, FloodRiskArea } from "../types";
import { mockDelay } from "../utils/mockApi";

export const getAnalyticsSummary = (): Promise<AnalyticsSummary> =>
  mockDelay(mockAnalytics);

export const getFloodRiskAreas = (): Promise<FloodRiskArea[]> =>
  mockDelay(mockFloodAreas);
