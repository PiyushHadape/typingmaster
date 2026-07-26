import React from 'react';

export default function StatsBar({
  wpm,
  rawWpm,
  accuracy,
  correctChars,
  incorrectChars,
  totalTyped,
  wordsTyped,
  timeRemaining,
  totalDuration,
}) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const stats = [
    { label: 'WPM', value: wpm, color: 'text-primary' },
    { label: 'Raw WPM', value: rawWpm, color: 'text-secondary' },
    { label: 'Accuracy', value: `${accuracy}%`, color: 'text-accent' },
    { label: 'Correct', value: correctChars, color: 'text-accent' },
    { label: 'Incorrect', value: incorrectChars, color: 'text-error' },
    { label: 'Chars', value: totalTyped, color: 'text-gray-300' },
    { label: 'Words', value: wordsTyped, color: 'text-gray-300' },
    { label: 'Time', value: formatTime(timeRemaining), color: 'text-gray-300' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 sm:p-5 backdrop-blur-sm">
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`text-lg sm:text-xl font-bold font-mono ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
