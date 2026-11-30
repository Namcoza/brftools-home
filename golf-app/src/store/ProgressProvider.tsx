// Holds progress in memory and saves it to the device after every change.
// Progress lives only on the device in v1 (no account, no server). See
// docs/app-map.md "Progress & persistence" for the sync plan.

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useReducer, useRef, useState, type Dispatch, type ReactNode } from "react";
import { initialState, reducer, type Action, type ProgressState } from "./model.ts";

const KEY = "marker.progress.v1";

interface Ctx {
  state: ProgressState;
  dispatch: Dispatch<Action>;
  ready: boolean;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [ready, setReady] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) dispatch({ type: "hydrate", state: JSON.parse(raw) as ProgressState });
      })
      .catch(() => {
        // Corrupt or unreadable: start fresh rather than crash.
      })
      .finally(() => {
        hydrated.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  return <ProgressContext.Provider value={{ state, dispatch, ready }}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
