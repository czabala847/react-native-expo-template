import { create } from "zustand"
import { devtools } from "zustand/middleware"
import { immer } from "zustand/middleware/immer"
import { createPersistedAuthSlice, IAuthSlice } from "./slices"

// combine slices
type AppState = IAuthSlice;

const useAppStore = create<AppState>()(
  devtools(
    immer((...a) => ({
      ...createPersistedAuthSlice(...a),

      // add other slices
    })),
    {
      name: "app-store", //TODO: Cambiar el nombre
      enabled: ["development", "local"].includes(process.env.NODE_ENV ?? ""),
    }
  )
);

export default useAppStore;
