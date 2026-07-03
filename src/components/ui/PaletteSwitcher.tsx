"use client";

import { usePalette, type Palette } from "@/components/layout/PaletteProvider";
import { cn } from "@/lib/utils";

const PALETTES: { id: Palette; label: string; light: string; dark: string }[] = [
  { id: "blueprint", label: "Blueprint",  light: "#2563EB", dark: "#3B82F6" },
  { id: "emerald",   label: "Emerald",    light: "#059669", dark: "#10B981" },
  { id: "amber",     label: "Amber",      light: "#D97706", dark: "#F59E0B" },
  { id: "violet",    label: "Violet",     light: "#7C3AED", dark: "#8B5CF6" },
];

export function PaletteSwitcher({ className }: { className?: string }) {
  const { palette, setPalette } = usePalette();

  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      role="group"
      aria-label="Switch colour palette"
    >
      {PALETTES.map((p) => {
        const isActive = palette === p.id;
        return (
          <button
            key={p.id}
            onClick={() => {
              console.log("click", p.id, "html classes before:", document.documentElement.className);
              setPalette(p.id);
              console.log("html classes after:", document.documentElement.className);
            }}
            aria-label={`${p.label} palette`}
            aria-pressed={isActive}
            title={p.label}
            className={cn(
              "relative w-[18px] h-[18px] rounded-full transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-1",
              isActive
                ? "scale-110"
                : "opacity-40 hover:opacity-75 hover:scale-105"
            )}
            style={{ backgroundColor: p.light }}
          >
            {/* Active ring — gap achieved via box-shadow */}
            {isActive && (
              <span
                className="absolute inset-[-4px] rounded-full border-2 pointer-events-none"
                style={{ borderColor: p.light }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
