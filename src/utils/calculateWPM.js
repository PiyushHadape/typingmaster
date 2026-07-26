export function calculateWPM(correctChars, timeElapsedMs) {
  if (timeElapsedMs <= 0) return 0;
  const minutes = timeElapsedMs / 60000;
  if (minutes <= 0) return 0;
  return Math.round(correctChars / 5 / minutes);
}

export function calculateRawWPM(totalChars, timeElapsedMs) {
  if (timeElapsedMs <= 0) return 0;
  const minutes = timeElapsedMs / 60000;
  if (minutes <= 0) return 0;
  return Math.round(totalChars / 5 / minutes);
}
