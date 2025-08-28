import AsyncStorage from "@react-native-async-storage/async-storage"
import { Platform } from "react-native"
import { StateStorage, createJSONStorage } from "zustand/middleware"

const isWeb = Platform.OS === "web" && typeof window !== "undefined";

const storageAPI: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      if (isWeb) {
        return Promise.resolve(localStorage.getItem(name));
      }
      return await AsyncStorage.getItem(name);
    } catch (e) {
      return null;
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    if (isWeb) {
      localStorage.setItem(name, value);
    } else {
      await AsyncStorage.setItem(name, value);
    }
  },
  removeItem: async (name: string): Promise<void> => {
    if (isWeb) {
      localStorage.removeItem(name);
    } else {
      await AsyncStorage.removeItem(name);
    }
  },
};

export const customStorage = createJSONStorage(() => storageAPI);
