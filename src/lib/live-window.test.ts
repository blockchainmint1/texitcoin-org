import { it as test } from "node:test";
import { strict as assert } from "node:assert";
import { isLiveWindow, nextLiveCallAtNoonCT, icsForNextCall } from "./live-window";

// 2026-10-29 is a Thursday; 2026-10-27 is a Tuesday. Noon Central in late
// October is CDT (UTC-5), so 12:30pm CT is 17:30 UTC.
const THURSDAY_NOON_CT = new Date("2026-10-29T17:30:00Z");
const TUESDAY_NOON_CT = new Date("2026-10-27T17:30:00Z");

test("Thursday midday Central is inside the live window", () => {
  assert.equal(isLiveWindow(THURSDAY_NOON_CT), true);
});

test("Tuesday midday Central is no longer a live call", () => {
  assert.equal(isLiveWindow(TUESDAY_NOON_CT), false);
});

test("next call from a Friday afternoon lands on the following Thursday", () => {
  // 2026-10-30 is a Friday, 1:00pm Central. 2026-11-05 is the next Thursday,
  // and daylight saving ended Nov 1, so noon Central there is CST (UTC-6).
  const next = nextLiveCallAtNoonCT(new Date("2026-10-30T18:00:00Z"));
  assert.equal(next.getTime(), Date.parse("2026-11-05T18:00:00Z"));
});

test("the calendar file repeats on Thursdays only", () => {
  const ics = icsForNextCall();
  assert.match(ics, /RRULE:FREQ=WEEKLY;BYDAY=TH/);
  assert.equal(ics.includes("BYDAY=TU"), false);
});
