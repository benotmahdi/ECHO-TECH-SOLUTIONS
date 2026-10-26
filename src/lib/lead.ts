import { createContext, useContext } from "react";

export type LeadKind = "order" | "demo" | null;

/** Opens the order or demo form from anywhere in the site layout. */
export const LeadContext = createContext<(kind: LeadKind) => void>(() => {});

export function useOpenLead() {
  return useContext(LeadContext);
}
