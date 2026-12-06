import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { RouteMap } from "@/components/RouteMap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tnaqqol — Live buses in Tunisia" },
      { name: "description", content: "See available buses, live delays and alternatives when something goes wrong." },
      { property: "og:title", content: "Tnaqqol — Live buses in Tunisia" },
      { property: "og:description", content: "Available buses, delays and smart alternatives across Tunisia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Status = "on-time" | "late" | "cancelled";
type Bus = { id: string; line: string; from: string; to: string; dep: string; eta: number; delay: number; status: Status; seats: number; operator: string; issue?: string };

const CITIES = ["Tunis", "Sousse", "Sfax", "Nabeul", "Bizerte", "Monastir", "Kairouan", "Gabès"];

const BUSES: Bus[] = [
  { id: "1", line: "TRANSTU 20", from: "Tunis", to: "Sousse", dep: "07:15", eta: 4, delay: 0, status: "on-time", seats: 12, operator: "SNTRI" },
  { id: "2", line: "SNTRI 102", from: "Tunis", to: "Sousse", dep: "07:40", eta: 18, delay: 25, status: "late", seats: 5, operator: "SNTRI", issue: "Heavy traffic on A1 near Hammamet" },
  { id: "3", line: "SNTRI 118", from: "Tunis", to: "Sousse", dep: "08:10", eta: 0, delay: 0, status: "cancelled", seats: 0, operator: "SNTRI", issue: "Mechanical breakdown" },
  { id: "4", line: "Louage", from: "Tunis", to: "Sousse", dep: "Now", eta: 6, delay: 0, status: "on-time", seats: 3, operator: "Station Moncef Bey" },
  { id: "5", line: "SNCFT Train", from: "Tunis", to: "Sousse", dep: "08:30", eta: 52, delay: 10, status: "late", seats: 40, operator: "SNCFT", issue: "Signal delay at Bir Bou Regba" },
  { id: "6", line: "SNTRI 210", from: "Tunis", to: "Sfax", dep: "07:30", eta: 9, delay: 0, status: "on-time", seats: 20, operator: "SNTRI" },
  { id: "7", line: "SRTGN 33", from: "Tunis", to: "Nabeul", dep: "07:50", eta: 14, delay: 40, status: "late", seats: 8, operator: "SRTGN", issue: "Road works in Grombalia" },
  { id: "8", line: "Louage", from: "Tunis", to: "Nabeul", dep: "Now", eta: 3, delay: 0, status: "on-time", seats: 2, operator: "Bab Alioua" },
];

function alternatives(bus: Bus): { title: string; detail: string; tag: string }[] {
  const others = BUSES.filter((b) => b.id !== bus.id && b.from === bus.from && b.to === bus.to && b.status !== "cancelled");
  const alts = others.map((b) => ({ title: `${b.line} · ${b.dep}`, detail: `Arrives in ${b.eta} min${b.delay ? ` (+${b.delay} late)` : ""} · ${b.seats} seats`, tag: b.line.includes("Louage") ? "Fastest" : b.line.includes("Train") ? "Most seats" : "Same route" }));
  alts.push({ title: "Bolt / taxi share", detail: `≈ ${bus.to === "Nabeul" ? 45 : 90} TND · split with 3 riders`, tag: "Door to door" });
  alts.push({ title: "Wait & get notified", detail: "We'll alert you when the next bus is 5 min away", tag: "Relax" });
  return alts;
}

const badge: Record<Status, string> = {
  "on-time": "bg-success/15 text-success",
  late: "bg-warning/20 text-warning-foreground",
  cancelled: "bg-destructive/15 text-destructive",
};

function Index() {
  const [from, setFrom] = useState("Tunis");
  const [to, setTo] = useState("Sousse");
  const [open, setOpen] = useState<Bus | null>(null);
  const list = useMemo(() => BUSES.filter((b) => b.from === from && b.to === to), [from, to]);
  const problems = list.filter((b) => b.status !== "on-time").length;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-5 pb-16 pt-8">
          <div className="flex items-center gap-2 text-sm font-semibold tracking-widest uppercase opacity-80">
            <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" /> Live · Tunisie
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Tnaqqol <span className="opacity-60 text-2xl">تنقّل</span></h1>
          <p className="mt-2 max-w-md opacity-85">Find your bus, see delays live, and get a plan B when things go wrong.</p>
        </div>
      </header>

      <main className="mx-auto -mt-10 max-w-3xl px-5 pb-16">
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3 rounded-2xl bg-card p-4 shadow-lg border">
          <label className="text-xs font-medium text-muted-foreground">From
            <select aria-label="From" value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-base text-foreground">
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <button aria-label="Swap" onClick={() => { setFrom(to); setTo(from); }} className="mb-1 rounded-full bg-secondary px-3 py-2 text-secondary-foreground">⇄</button>
          <label className="text-xs font-medium text-muted-foreground">To
            <select aria-label="To" value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-base text-foreground">
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>

        <div className="mt-5">
          <RouteMap from={from} to={to} />
          <p className="mt-1 text-xs text-muted-foreground">Google Maps directions · {from} → {to}</p>
        </div>

        {problems > 0 && (
          <div className="mt-5 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm">
            ⚠️ <b>{problems}</b> trip{problems > 1 ? "s" : ""} on this route {problems > 1 ? "have" : "has"} problems. Tap one to see alternatives.
          </div>
        )}

        <h2 className="mt-8 mb-3 text-lg font-semibold">Available departures</h2>
        {list.length === 0 && <p className="rounded-xl border bg-card p-6 text-muted-foreground">No buses on this route right now. Try Tunis → Sousse, Sfax or Nabeul.</p>}
        <ul className="space-y-3">
          {list.map((b) => (
            <li key={b.id}>
              <button onClick={() => setOpen(b)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border bg-card p-4 text-left transition hover:border-primary">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-semibold">{b.line}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${badge[b.status]}`}>
                      {b.status === "on-time" ? "On time" : b.status === "late" ? `+${b.delay} min late` : "Cancelled"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">Departs {b.dep} · {b.operator} · {b.seats} seats</p>
                  {b.issue && <p className="mt-1 text-sm text-destructive">{b.issue}</p>}
                </div>
                <div className="shrink-0 text-right">
                  {b.status === "cancelled" ? <span className="text-sm font-medium text-primary">See options →</span> : <><div className="text-2xl font-bold text-primary">{b.eta + b.delay}</div><div className="text-xs text-muted-foreground">min</div></>}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </main>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 sm:items-center" onClick={() => setOpen(null)}>
          <div role="dialog" aria-label="Trip options" className="w-full max-w-lg rounded-t-2xl bg-card p-6 sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{open.line}</h3>
                <p className="text-sm text-muted-foreground">{open.from} → {open.to} · {open.dep}</p>
              </div>
              <button onClick={() => setOpen(null)} aria-label="Close" className="text-muted-foreground">✕</button>
            </div>
            {open.issue ? <p className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">Problem: {open.issue}</p> : <p className="mt-4 rounded-lg bg-success/10 p-3 text-sm text-success">Running normally. Arrives in {open.eta} min.</p>}
            <h4 className="mt-5 mb-2 font-semibold">{open.issue ? "Your choices" : "Other options"}</h4>
            <ul className="space-y-2">
              {alternatives(open).map((a) => (
                <li key={a.title} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                  <div className="min-w-0"><div className="font-medium">{a.title}</div><div className="text-sm text-muted-foreground">{a.detail}</div></div>
                  <span className="shrink-0 rounded-full bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">{a.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
