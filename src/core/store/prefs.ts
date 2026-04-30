import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ThemeId } from "../../theme/themes";

export interface UserPrefs {
  name: string;
  gender: "male" | "female" | "other" | null;
  goals: string[];
  tools: string[];
  city: string;
  theme: ThemeId;
  onboarded: boolean;
  setPartial: (p: Partial<Omit<UserPrefs, "setPartial" | "reset">>) => void;
  reset: () => void;
}

export const useUserPrefs = create<UserPrefs>()(
  persist(
    (set) => ({
      name: "",
      gender: null,
      goals: [],
      tools: [],
      city: "",
      theme: "night",
      onboarded: false,
      setPartial: (p) => set(p),
      reset: () =>
        set({ name: "", gender: null, goals: [], tools: [], city: "", theme: "night", onboarded: false }),
    }),
    { 
      name: "deen.prefs",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
