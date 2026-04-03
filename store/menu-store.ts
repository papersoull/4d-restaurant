import { create } from "zustand";
import { menuItems } from "@/data/menu";

type CameraMode = "default" | "table";

type MenuState = {
  selectedItemId: string;
  selectedIngredientId: string | null;
  extraCheese: boolean;
  removeOnions: boolean;
  cameraMode: CameraMode;
  setSelectedItemId: (id: string) => void;
  setSelectedIngredientId: (id: string | null) => void;
  setExtraCheese: (value: boolean) => void;
  setRemoveOnions: (value: boolean) => void;
  setCameraMode: (mode: CameraMode) => void;
};

export const useMenuStore = create<MenuState>((set) => ({
  selectedItemId: menuItems[0].id,
  selectedIngredientId: null,
  extraCheese: false,
  removeOnions: false,
  cameraMode: "default",
  setSelectedItemId: (id) => set({ selectedItemId: id, selectedIngredientId: null }),
  setSelectedIngredientId: (id) => set({ selectedIngredientId: id }),
  setExtraCheese: (value) => set({ extraCheese: value }),
  setRemoveOnions: (value) => set({ removeOnions: value }),
  setCameraMode: (mode) => set({ cameraMode: mode })
}));
