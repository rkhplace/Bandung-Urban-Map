import { create } from "zustand";
import type { Status } from "../types";

interface MapFilterState {
  search: string;
  status: "all" | Status;
  district: string;
  setSearch: (search: string) => void;
  setStatus: (status: "all" | Status) => void;
  setDistrict: (district: string) => void;
  reset: () => void;
}

export const useMapFilterStore = create<MapFilterState>((set) => ({
  search: "",
  status: "all",
  district: "all",
  setSearch: (search) => set({ search }),
  setStatus: (status) => set({ status }),
  setDistrict: (district) => set({ district }),
  reset: () => set({ search: "", status: "all", district: "all" }),
}));
