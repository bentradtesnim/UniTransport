import type { Bus, Status } from "./types";

const STATUS_BADGE: Record<Status, string> = {
  "on-time": "bg-success/15 text-success",
  late: "bg-warning/20 text-warning-foreground",
  cancelled: "bg-destructive/15 text-destructive",
};

function statusLabel(bus: Bus) {
  if (bus.status === "on-time") return "On time";
  if (bus.status === "late") return `+${bus.delay} min late`;
  return "Cancelled";
}

export function DepartureCard({ bus, onSelect }: { bus: Bus; onSelect: (bus: Bus) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(bus)}
        className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border bg-card p-4 text-left transition hover:border-primary"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-semibold">{bus.line}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_BADGE[bus.status]}`}
            >
              {statusLabel(bus)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Departs {bus.dep} · {bus.operator} · {bus.seats} seats
          </p>
          {bus.issue && <p className="mt-1 text-sm text-destructive">{bus.issue}</p>}
        </div>
        <div className="shrink-0 text-right">
          {bus.status === "cancelled" ? (
            <span className="text-sm font-medium text-primary">See options →</span>
          ) : (
            <>
              <div className="text-2xl font-bold text-primary">{bus.eta + bus.delay}</div>
              <div className="text-xs text-muted-foreground">min</div>
            </>
          )}
        </div>
      </button>
    </li>
  );
}
