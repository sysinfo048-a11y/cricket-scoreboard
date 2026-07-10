export type BallType =
  | "DOT"
  | "1"
  | "2"
  | "3"
  | "4"
  | "6"
  | "WD"
  | "NB"
  | "B"
  | "LB"
  | "W";

export function updateCurrentOver(
  currentOver: string[],
  ball: BallType
) {
  const updated = [...currentOver, ball];

  // Keep only the last 6 balls shown
  if (updated.length > 6) {
    updated.shift();
  }

  return updated;
}