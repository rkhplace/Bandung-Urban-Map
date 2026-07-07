import { mockReports } from "../data/mockReports";
import type { Report } from "../types";
import { mockDelay } from "../utils/mockApi";

export const getReports = (): Promise<Report[]> => mockDelay(mockReports);
