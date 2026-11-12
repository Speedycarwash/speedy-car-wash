// The home page is a wash tunnel. Each scene is a station, marked in the DOM with
// data-station="<id>" (and data-sticky when it pins). The WashLane reads these.

/** Stops drawn on the lane, left to right. `sub` jumps inside a pinned scene. */
export const STOPS = [
  { label: "Arrive", target: "arrive", sub: 0 },
  { label: "Drive on", target: "drive-on", sub: 0 },
  { label: "Foam", target: "foam", sub: 0.3 },
  { label: "Rinse", target: "foam", sub: 0.66 },
  { label: "Shine", target: "foam", sub: 0.92 },
  { label: "Pay", target: "pay", sub: 0 },
  { label: "Outlets", target: "outlets", sub: 0 },
  { label: "Exit", target: "exit", sub: 0.6 },
] as const;

/**
 * How far the little car travels (lane 0..1) and how the wash clock runs
 * (seconds left) across each scene. The clock spends most of its time in the
 * foam, like a real wash. "About 4 minutes" is the signboard's own claim.
 */
export const SEGMENTS: Record<string, { lane: [number, number]; clock: [number, number] }> = {
  arrive: { lane: [0, 1 / 7], clock: [240, 228] },
  "drive-on": { lane: [1 / 7, 0.2], clock: [228, 214] },
  "lights-down": { lane: [0.2, 0.25], clock: [214, 205] },
  foam: { lane: [0.25, 0.6], clock: [205, 45] },
  out: { lane: [0.6, 0.66], clock: [45, 30] },
  pay: { lane: [0.66, 0.74], clock: [30, 15] },
  outlets: { lane: [0.74, 0.88], clock: [15, 5] },
  exit: { lane: [0.88, 1], clock: [5, 0] },
};

export const formatClock = (secondsLeft: number) => {
  const s = Math.max(0, Math.round(secondsLeft));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
