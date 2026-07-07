import { mockSensors } from "../data/mockSensors";
import type { Sensor } from "../types";
import { mockDelay } from "../utils/mockApi";

export const getSensors = (): Promise<Sensor[]> => mockDelay(mockSensors);
