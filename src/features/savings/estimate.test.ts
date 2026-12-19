import { describe, expect, it } from "vitest";
import { estimateSavings, WORKING_WEEKS_PER_YEAR } from "./estimate";

describe("estimateSavings", () => {
  it("multiplies people, weekly hours and working weeks", () => {
    const r = estimateSavings({ people: 2, hoursPerWeek: 5, costPerHour: 20 });
    expect(r.hoursPerYear).toBe(2 * 5 * WORKING_WEEKS_PER_YEAR);
    expect(r.costPerYear).toBe(r.hoursPerYear * 20);
    expect(r.workdaysPerYear).toBe(Math.round(r.hoursPerYear / 8));
  });

  it("treats empty, negative or huge values safely", () => {
    expect(
      estimateSavings({ people: Number.NaN, hoursPerWeek: -3, costPerHour: 20 })
        .costPerYear,
    ).toBe(0);
    expect(
      estimateSavings({ people: 1, hoursPerWeek: 999, costPerHour: 1 })
        .hoursPerYear,
    ).toBe(60 * WORKING_WEEKS_PER_YEAR);
  });
});
