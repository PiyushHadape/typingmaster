import React from 'react';

export default function Hero({ onStartTest }) {
  return (
    <section id="home" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
          Improve Your
          <br />
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Typing Speed
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Practice typing with live statistics and improve your typing skills through distraction-free practice.
        </p>

        <button
          onClick={onStartTest}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold text-lg rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5"
        >
          Start Test
          <svg
            className="w-5 h-5 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        {/* Keyboard illustration */}
        <div className="mt-16 max-w-3xl mx-auto">
          <KeyboardIllustration />
        </div>
      </div>
    </section>
  );
}

function KeyboardIllustration() {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ];

  return (
    <div className="relative">
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 sm:p-6 backdrop-blur-sm">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex justify-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2"
            style={{ paddingLeft: rowIndex === 1 ? '1.5rem' : rowIndex === 2 ? '3rem' : '0' }}
          >
            {row.map((key) => (
              <div
                key={key}
                className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md sm:rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-[10px] sm:text-xs font-mono font-medium text-gray-500 hover:bg-primary/20 hover:text-primary hover:border-primary/30 transition-all duration-200"
              >
                {key}
              </div>
            ))}
          </div>
        ))}
        {/* Spacebar */}
        <div className="flex justify-center mt-1.5 sm:mt-2">
          <div className="w-40 sm:w-56 h-7 sm:h-9 rounded-md sm:rounded-lg bg-white/[0.06] border border-white/[0.08]" />
        </div>
      </div>
    </div>
  );
}
