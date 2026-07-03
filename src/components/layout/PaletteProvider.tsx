"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Palette = "blueprint" | "emerald" | "amber" | "violet";

const STORAGE_KEY = "cwm-palette";
const VALID_PALETTES: Palette[] = ["blueprint", "emerald", "amber", "violet"];

interface PaletteContextValue {
  palette: Palette;
  setPalette: (p: Palette) => void;
}

const PaletteContext = createContext<PaletteContextValue>({
  palette: "blueprint",
  setPalette: () => {},
});

export function usePalette() {
  return useContext(PaletteContext);
}

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [palette, setPaletteState] = useState<Palette>("blueprint");

  useEffect(() => {
    // Sync React state with what the anti-FOUC inline script already applied
    const stored = localStorage.getItem(STORAGE_KEY) as Palette | null;
    if (stored && VALID_PALETTES.includes(stored)) {
      setPaletteState(stored);
    }
  }, []);

  const setPalette = (p: Palette) => {
    const root = document.documentElement;
    root.classList.remove(...VALID_PALETTES.map((v) => `theme-${v}`));
    if (p !== "blueprint") {
      root.classList.add(`theme-${p}`);
    }
    localStorage.setItem(STORAGE_KEY, p);
    setPaletteState(p);
  };

  return (
    <PaletteContext.Provider value={{ palette, setPalette }}>
      {children}
    </PaletteContext.Provider>
  );
}
