"use client";

import { createContext, useContext } from "react";
import { defaultSettings, type SiteSettings } from "@/data/settings";

const SettingsContext = createContext<SiteSettings>(defaultSettings);

export function SettingsProvider({ value, children }: { value: SiteSettings; children: React.ReactNode }) {
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);
