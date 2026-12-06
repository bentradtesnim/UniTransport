import { describe, expect, it } from "vitest";

import { getAlternatives } from "./alternatives";
import { BUSES } from "./data";

describe("getAlternatives", () => {
  it("suggests other departures on the route and excludes cancelled ones", () => {
    const bus = BUSES.find((candidate) => candidate.id === "2");
    if (!bus) throw new Error("Expected bus 2 to exist");

    const titles = getAlternatives(bus).map((alternative) => alternative.title);

    expect(titles).toContain("TRANSTU 20 · 07:15");
    expect(titles).toContain("Louage · Now");
    expect(titles).not.toContain("SNTRI 118 · 08:10");
  });

  it("always offers a taxi alternative and a notification option", () => {
    const bus = BUSES.find((candidate) => candidate.id === "7");
    if (!bus) throw new Error("Expected bus 7 to exist");

    const titles = getAlternatives(bus).map((alternative) => alternative.title);

    expect(titles).toContain("Bolt / taxi share");
    expect(titles).toContain("Wait & get notified");
  });
});
