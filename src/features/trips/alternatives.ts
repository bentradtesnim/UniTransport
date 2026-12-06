import { BUSES } from "./data";
import type { Alternative, Bus } from "./types";

export function getAlternatives(bus: Bus, buses: readonly Bus[] = BUSES): Alternative[] {
  const otherDepartures = buses.filter(
    (candidate) =>
      candidate.id !== bus.id &&
      candidate.from === bus.from &&
      candidate.to === bus.to &&
      candidate.status !== "cancelled",
  );

  const alternatives: Alternative[] = otherDepartures.map((candidate) => ({
    title: `${candidate.line} · ${candidate.dep}`,
    detail: `Arrives in ${candidate.eta} min${
      candidate.delay ? ` (+${candidate.delay} late)` : ""
    } · ${candidate.seats} seats`,
    tag: candidate.line.includes("Louage")
      ? "Fastest"
      : candidate.line.includes("Train")
        ? "Most seats"
        : "Same route",
  }));

  alternatives.push({
    title: "Bolt / taxi share",
    detail: `≈ ${bus.to === "Nabeul" ? 45 : 90} TND · split with 3 riders`,
    tag: "Door to door",
  });
  alternatives.push({
    title: "Wait & get notified",
    detail: "We'll alert you when the next bus is 5 min away",
    tag: "Relax",
  });

  return alternatives;
}
