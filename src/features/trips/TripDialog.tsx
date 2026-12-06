import { useEffect, useMemo } from "react";

import { getAlternatives } from "./alternatives";
import type { Bus } from "./types";

export function TripDialog({ bus, onClose }: { bus: Bus; onClose: () => void }) {
  const alternatives = useMemo(() => getAlternatives(bus), [bus]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Trip options"
        aria-modal="true"
        className="w-full max-w-lg rounded-t-2xl bg-card p-6 sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold">{bus.line}</h3>
            <p className="text-sm text-muted-foreground">
              {bus.from} → {bus.to} · {bus.dep}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted-foreground"
          >
            ✕
          </button>
        </div>
        {bus.issue ? (
          <p className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
            Problem: {bus.issue}
          </p>
        ) : (
          <p className="mt-4 rounded-lg bg-success/10 p-3 text-sm text-success">
            Running normally. Arrives in {bus.eta} min.
          </p>
        )}
        <h4 className="mt-5 mb-2 font-semibold">{bus.issue ? "Your choices" : "Other options"}</h4>
        <ul className="space-y-2">
          {alternatives.map((alternative) => (
            <li
              key={alternative.title}
              className="flex items-center justify-between gap-3 rounded-lg border p-3"
            >
              <div className="min-w-0">
                <div className="font-medium">{alternative.title}</div>
                <div className="text-sm text-muted-foreground">{alternative.detail}</div>
              </div>
              <span className="shrink-0 rounded-full bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">
                {alternative.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
