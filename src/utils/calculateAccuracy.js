export function calculateAccuracy(correctChars, totalTyped) {
  if (totalTyped === 0) return 100;
  return ((correctChars / totalTyped) * 100).toFixed(2);
}

export function getGrade(wpm, accuracy) {
  if (wpm >= 80 && accuracy >= 98) return 'A+';
  if (wpm >= 60 && accuracy >= 95) return 'A';
  if (wpm >= 45 && accuracy >= 90) return 'B';
  if (wpm >= 30 && accuracy >= 85) return 'C';
  return 'D';
}
