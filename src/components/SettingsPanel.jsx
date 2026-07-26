import React from 'react';

const durations = [1, 2, 3, 5, 10, 15, 20];
const difficulties = ['Easy', 'Medium', 'Hard'];
const fontSizes = [
  { label: 'Small', value: 'text-base' },
  { label: 'Medium', value: 'text-lg' },
  { label: 'Large', value: 'text-xl' },
];
const themes = ['Dark', 'Light'];

export default function SettingsPanel({
  settings,
  onSettingsChange,
  onStartTest,
}) {
  const { duration, difficulty, fontSize, theme } = settings;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onStartTest();
    }
  };

  return (
    <section id="settings" className="py-16 px-4 sm:px-6 lg:px-8" tabIndex={-1} onKeyDown={handleKeyDown}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
          Test Settings
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Duration */}
          <SettingCard title="Duration">
            <div className="flex flex-wrap gap-2">
              {durations.map((min) => (
                <button
                  key={min}
                  onClick={() => onSettingsChange({ ...settings, duration: min })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    duration === min
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-white border border-white/[0.06]'
                  }`}
                >
                  {min} min
                </button>
              ))}
            </div>
          </SettingCard>

          {/* Difficulty */}
          <SettingCard title="Difficulty">
            <div className="flex flex-wrap gap-2">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => onSettingsChange({ ...settings, difficulty: diff })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    difficulty === diff
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-white border border-white/[0.06]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </SettingCard>

          {/* Font Size */}
          <SettingCard title="Font Size">
            <div className="flex flex-wrap gap-2">
              {fontSizes.map((fs) => (
                <button
                  key={fs.label}
                  onClick={() => onSettingsChange({ ...settings, fontSize: fs.value })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    fontSize === fs.value
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-white border border-white/[0.06]'
                  }`}
                >
                  {fs.label}
                </button>
              ))}
            </div>
          </SettingCard>

          {/* Theme */}
          <SettingCard title="Theme">
            <div className="flex flex-wrap gap-2">
              {themes.map((t) => (
                <button
                  key={t}
                  onClick={() => onSettingsChange({ ...settings, theme: t })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    theme === t
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-white border border-white/[0.06]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </SettingCard>
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onStartTest}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold text-lg rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5"
          >
            Start Test
            <span className="text-white/60 text-sm font-normal">(Press Enter)</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function SettingCard({ title, children }) {
  return (
    <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 backdrop-blur-sm hover:border-white/[0.1] transition-colors">
      <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">{title}</h3>
      {children}
    </div>
  );
}
