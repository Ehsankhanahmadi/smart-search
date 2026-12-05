"use client";

export type SearchMode = "frontend" | "backend";

interface HeaderProps {
  mode: SearchMode;
  onModeChange: (mode: SearchMode) => void;
}

export default function Header({mode,onModeChange,}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 lg:px-8">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" />
              <path d="M3 11h18l1 3v4h-2v2h-3v-2H7v2H4v-2H2v-4l1-3Z" />
              <path d="M6 15h.01M18 15h.01" />
            </svg>
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-foreground">
              Auto<span className="text-primary">Find</span>
            </h1>
            <p className="text-[11px] font-medium text-text-muted">
              جستجوی هوشمند خودرو
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-medium text-text-secondary sm:block">
            حالت جستجو
          </span>

          <div className="flex items-center rounded-xl border border-border bg-surface-secondary p-1">
            <button type="button" onClick={() => onModeChange("frontend")} aria-pressed={mode === "frontend"}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                mode === "frontend" ? "bg-white text-primary shadow-sm" : "text-text-secondary hover:text-foreground"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${mode === "frontend" ? "bg-success" : "bg-gray-300"}`}/>
              Frontend
            </button>

            <button type="button" onClick={() => onModeChange("backend")} aria-pressed={mode === "backend"}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                mode === "backend" ? "bg-white text-primary shadow-sm" : "text-text-secondary hover:text-foreground"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${mode === "backend" ? "bg-success" : "bg-gray-300"}`}/>
              Backend
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}
