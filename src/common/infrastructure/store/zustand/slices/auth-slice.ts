import { StateCreator } from "zustand"
import { persist } from 'zustand/middleware'
import { customStorage } from '../custom-storages/custom-async-storage'

export interface IAuthSlice {
  auth: {
    user: string | null;
    login: (user: string) => void;
    logout: () => void;
  };
}

export const createAuthSlice: StateCreator<
  IAuthSlice,
  [["zustand/immer", never]],
  [],
  IAuthSlice
> = (set) => ({
  auth: {
    user: null,
    login: (user) =>
      set((state) => {
        state.auth.user = user;
      }),
    logout: () =>
      set((state) => {
        state.auth.user = null;
      }),
  },
});

export const createPersistedAuthSlice = persist(createAuthSlice, {
  name: 'auth-storage', //TODO: Cambiar el nombre,
  storage: customStorage
});