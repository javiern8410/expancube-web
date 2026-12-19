/** Working weeks in a year once holidays and bank holidays are taken out. */
export const WORKING_WEEKS_PER_YEAR = 46;

export type SavingsInput = {
  people: number;
  hoursPerWeek: number;
  costPerHour: number;
};

export type SavingsEstimate = {
  hoursPerYear: number;
  costPerYear: number;
  workdaysPerYear: number;
};

const clamp = (value: number, max: number) =>
  Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0;

/** What the repetitive task costs today, from the visitor's own figures. */
export function estimateSavings(input: SavingsInput): SavingsEstimate {
  const people = clamp(input.people, 500);
  const hoursPerWeek = clamp(input.hoursPerWeek, 60);
  const costPerHour = clamp(input.costPerHour, 500);
  const hoursPerYear = Math.round(
    people * hoursPerWeek * WORKING_WEEKS_PER_YEAR,
  );
  return {
    hoursPerYear,
    costPerYear: Math.round(hoursPerYear * costPerHour),
    workdaysPerYear: Math.round(hoursPerYear / 8),
  };
}
