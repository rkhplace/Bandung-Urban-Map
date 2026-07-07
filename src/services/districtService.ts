import { mockDistricts, mockPublicFacilities } from "../data/mockDistricts";
import type { District, PublicFacility } from "../types";
import { mockDelay } from "../utils/mockApi";

export const getDistricts = (): Promise<District[]> => mockDelay(mockDistricts);

export const getPublicFacilities = (): Promise<PublicFacility[]> =>
  mockDelay(mockPublicFacilities);
