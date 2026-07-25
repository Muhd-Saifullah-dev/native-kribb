import { create } from "zustand";

export type PropertyType = "appartment" | "house" | "villa" | "studio" | null;

interface FilterState {
  search: string;
  type: PropertyType;
  bedrooms: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  setSearch: (value: string) => void;
  setType: (value: PropertyType) => void;
  setBedrooms: (value: number | null) => void;
  setMinPrice: (value: number | null) => void;
  setMaxPrice: (value: number | null) => void;
  resetFilter: () => void;
}


export const useFilterStore=create<FilterState>((set)=>({
  search:"",
  type:null,
    bedrooms:null,
    maxPrice:null,
    minPrice:null,


      setSearch: (value: string) => set({search:value}),
  setType: (value) =>set({type:value}),
  setBedrooms: (value) => set({bedrooms:value}),
  setMinPrice: (value) =>set({minPrice:value}),
  setMaxPrice: (value) => set({maxPrice:value}),
  resetFilter: () => set({
      search:"",
  type:null,
    bedrooms:null,
    maxPrice:null,
    minPrice:null,
  })
}))