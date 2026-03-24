import { buildCalendarDays } from "../calendarUtils";

describe("buildCalendarDays", () => {
  it("pads the first week of a month that starts mid-week", () => {
    const days = buildCalendarDays(2026, 3);

    expect(days.slice(0, 4)).toEqual([null, null, null, 1]);
    expect(days[days.length - 1]).toBe(null);
  });

  it("includes every day in a 31-day month", () => {
    const days = buildCalendarDays(2026, 2);
    const numericDays = days.filter(Boolean);

    expect(numericDays).toHaveLength(31);
    expect(numericDays[0]).toBe(1);
    expect(numericDays[numericDays.length - 1]).toBe(31);
  });
});
