import { useMemo } from "react";
import { INCLUDE_DRAFTS } from "../config.ts";
import { availableScenarios } from "./index.ts";

export function useScenarios() {
  return useMemo(() => availableScenarios(INCLUDE_DRAFTS), []);
}
