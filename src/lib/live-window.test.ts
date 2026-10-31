import { expect, test } from "bun:test";
import { isLiveWindow, nextLiveCallAtNoonCT, icsForNextCall } from "./live-window";

// 2026-10-29 is a Thursday; 2026-10-27 is a Tuesday. Noon Central in late
// October is CDT (UTC-5), so 12:30pm CT is 17:30 UTC.
const THURSDAY_NOON_CT = new Date("2026-10-29T17:30:00Z");
const TUESDAY_NOON_CT = new Date("2026-10-27T17:30:00Z");

test("Thursday midday Central is inside the live window", () => {
  expect(isLiveWindow(THURSDAY_NOON_CT)).toBe(true);
});

test("Tuesday midday Central is no longer a live call", () => {
  expect(isLiveWindow(TUESDAY_NOON_CT)).toBe(false);
});

test("next call from a Friday afternoon lands on the following Thursday", () => {
  // 2026-10-30 is a Friday, 1:00pm Central.
  const next = nextLiveCallAtNoonCT(new Date("2026-10-30T18:00:00Z"));
  // 2026-11-05 is a Thursday; DST ended Nov 1, so noon Central is CST (UTC-6).
  expect(next.getTime()).toBe(Date.parse("2026-11-05T18:00:00Z"));
});

test("the calendar file repeats on Thursdays only", () => {
  const ics = icsForNextCall();
  expect(ics).toContain("RRULE:FREQ=WEEKLY;BYDAY=TH");
  expect(ics).not.toContain("TU");
});
