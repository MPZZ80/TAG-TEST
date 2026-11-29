/*
 * Dataset: stop
 * What it holds: how the commuter is told that their stop is approaching (SPEC-14). The run and the stop come from the
 *   trip of the day: the leg in progress, or the next leg with a run; the commuter can change the stop when boarding.
 * Used by: stop.html (<stop-watch>), today.html (<stop-line>)
 * Fields: warn_before (minutes before the stop), repeat_every (minutes), repeat_max, channels_without_looking[]
 * Source: mock
 * Updated: 2026-11-29
 */
window.DATA = window.DATA || {};
DATA.stop = {
  // how far before and how often: provisional, OQ-29; reaching someone asleep is OQ-30
  warn_before: 5,
  repeat_every: 2,
  repeat_max: 3,
  // the channels that reach the commuter without looking (OQ-03): provisional, vibration and sound with the notification
  channels_without_looking: ["Vibration and sound"]
};
