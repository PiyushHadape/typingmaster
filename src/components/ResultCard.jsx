import React from 'react';
import { getGrade } from '../utils/calculateAccuracy';

export default function ResultCard({
  wpm,
  rawWpm,
  accuracy,
  correctChars,
  incorrectChars,
  totalTyped,
  wordsTyped,
  duration,
  onRestart,
  onNewTest,
}) {
  const grade = getGrade(wpm, parseFloat(accuracy));

  const gradeColors = {
    'A+': 'text-accent',
    'A': 'text-accent/80',
    'B': 'text-primary',
    'C': 'text-yellow-400',
    'D': 'text-error',
  };

  const stats = [
    { label: 'WPM', value: wpm },
    { label: 'Raw WPM', value: rawWpm },
    { label: 'Accuracy', value: `${accuracy}%` },
    { label: 'Correct Characters', value: correctChars },
    { label: 'Incorrect Characters', value: incorrectChars },
    { label: 'Characters Typed', value: totalTyped },
    { label: 'Words Typed', value: wordsTyped },
    { label: 'Duration', value: `${duration} min` },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#12121a] border border-white/[0.08] rounded-3xl p-8 sm:p-10 max-w-lg w-full shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Test Complete</h2>
          <div className={`text-6xl font-extrabold ${gradeColors[grade]} mt-4`}>
            {grade}
          </div>
          <p className="text-gray-500 text-sm mt-2">Typing Grade</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center"
            >
              <div className="text-lg font-bold text-white font-mono">{stat.value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all duration-200"
          >
            Restart Test
          </button>
          <button
            onClick={onNewTest}
            className="flex-1 px-4 py-3 bg-white/[0.06] hover:bg-white/[0.1] text-white font-semibold rounded-xl border border-white/[0.08] transition-all duration-200"
          >
            New Test
          </button>
        </div>
      </div>
    </div>
  );
}
