import React, { useState, useRef, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SettingsPanel from './components/SettingsPanel';
import TypingArea from './components/TypingArea';
import StatsBar from './components/StatsBar';
import ProgressBar from './components/ProgressBar';
import ResultCard from './components/ResultCard';
import Footer from './components/Footer';
import { useTimer } from './hooks/useTimer';
import { useTyping } from './hooks/useTyping';
import { calculateWPM, calculateRawWPM } from './utils/calculateWPM';
import { calculateAccuracy } from './utils/calculateAccuracy';
import { generateTextForDuration, appendParagraph } from './utils/generateParagraph';

export default function App() {
  const [view, setView] = useState('home');
  const [settings, setSettings] = useState({
    duration: 1,
    difficulty: 'Easy',
    fontSize: 'text-lg',
    theme: 'Dark',
  });
  const [targetText, setTargetText] = useState('');
  const [wpm, setWpm] = useState(0);
  const [rawWpm, setRawWpm] = useState(0);
  const [accuracy, setAccuracy] = useState('100.00');
  const [wordsTyped, setWordsTyped] = useState(0);

  const inputRef = useRef(null);
  const testStartedRef = useRef(false);

  const {
    timeRemaining,
    isRunning,
    isFinished,
    start: startTimer,
    stop: stopTimer,
    reset: resetTimer,
    totalDuration,
  } = useTimer(settings.duration);

  const {
    typedText,
    correctChars,
    incorrectChars,
    currentIndex,
    hasStarted,
    mistakeIndices,
    handleInput,
    reset: resetTyping,
    getElapsedTime,
  } = useTyping(targetText);

  // Generate text based on duration AND difficulty
  const initTest = useCallback(() => {
    const text = generateTextForDuration(settings.duration, settings.difficulty);
    setTargetText(text);
    resetTimer();
    resetTyping();
    setWpm(0);
    setRawWpm(0);
    setAccuracy('100.00');
    setWordsTyped(0);
    testStartedRef.current = false;
  }, [resetTimer, resetTyping, settings.duration, settings.difficulty]);

  const handleStartTest = useCallback(() => {
    initTest();
    setView('test');
  }, [initTest]);

  const handleRestartTest = useCallback(() => {
    initTest();
    setView('test');
  }, [initTest]);

  const handleNewTest = useCallback(() => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback(() => {
    if (isRunning) {
      stopTimer();
    }
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isRunning, stopTimer]);

  // Start timer on first keypress
  useEffect(() => {
    if (view === 'test' && hasStarted && !isRunning && !isFinished && !testStartedRef.current) {
      testStartedRef.current = true;
      startTimer();
    }
  }, [view, hasStarted, isRunning, isFinished, startTimer]);

  // Update stats on every keystroke
  useEffect(() => {
    if (view === 'test') {
      const elapsed = getElapsedTime();
      const currentWpm = calculateWPM(correctChars, elapsed);
      const currentRawWpm = calculateRawWPM(typedText.length, elapsed);
      const currentAccuracy = calculateAccuracy(correctChars, typedText.length);
      const currentWords = typedText.trim().split(/\s+/).filter(Boolean).length;

      setWpm(currentWpm);
      setRawWpm(currentRawWpm);
      setAccuracy(currentAccuracy);
      setWordsTyped(currentWords);
    }
  }, [typedText, correctChars, view, getElapsedTime]);

  // Dynamically append more text when running low (respects difficulty)
  useEffect(() => {
    if (view === 'test' && isRunning && currentIndex > targetText.length - 200) {
      setTargetText((prev) => appendParagraph(prev, settings.difficulty));
    }
  }, [currentIndex, targetText.length, view, isRunning, settings.difficulty]);

  // Handle test completion
  useEffect(() => {
    if (isFinished && view === 'test') {
      setView('result');
    }
  }, [isFinished, view]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (view === 'test') {
          handleRestartTest();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view, handleRestartTest]);

  // Browser back button support
  useEffect(() => {
    const handlePopState = () => {
      if (view !== 'home') {
        setView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [view]);

  // Apply theme
  useEffect(() => {
    if (settings.theme === 'Light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [settings.theme]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${settings.theme === 'Light' ? 'bg-gray-50 text-gray-900' : 'bg-background text-white'}`}>
      <Navbar
        view={view}
        onNavigateHome={handleNavigateHome}
      />

      {view === 'home' && (
        <>
          <Hero onStartTest={handleStartTest} />
          <SettingsPanel
            settings={settings}
            onSettingsChange={setSettings}
            onStartTest={handleStartTest}
          />
          <AboutSection />
          <InstructionsSection />
        </>
      )}

      {view === 'test' && (
        <div className="pt-24 pb-8">
          <StatsBar
            wpm={wpm}
            rawWpm={rawWpm}
            accuracy={accuracy}
            correctChars={correctChars}
            incorrectChars={incorrectChars}
            totalTyped={typedText.length}
            wordsTyped={wordsTyped}
            timeRemaining={timeRemaining}
            totalDuration={totalDuration}
          />
          <ProgressBar timeRemaining={timeRemaining} totalDuration={totalDuration} />
          <div className="mt-6">
            <TypingArea
              targetText={targetText}
              typedText={typedText}
              currentIndex={currentIndex}
              mistakeIndices={mistakeIndices}
              fontSize={settings.fontSize}
              isRunning={isRunning}
              isFinished={isFinished}
              onInput={handleInput}
              inputRef={inputRef}
            />
          </div>
        </div>
      )}

      {view === 'result' && (
        <>
          <div className="pt-24 pb-8">
            <StatsBar
              wpm={wpm}
              rawWpm={rawWpm}
              accuracy={accuracy}
              correctChars={correctChars}
              incorrectChars={incorrectChars}
              totalTyped={typedText.length}
              wordsTyped={wordsTyped}
              timeRemaining={0}
              totalDuration={totalDuration}
            />
            <ProgressBar timeRemaining={0} totalDuration={totalDuration} />
          </div>
          <ResultCard
            wpm={wpm}
            rawWpm={rawWpm}
            accuracy={accuracy}
            correctChars={correctChars}
            incorrectChars={incorrectChars}
            totalTyped={typedText.length}
            wordsTyped={wordsTyped}
            duration={settings.duration}
            onRestart={handleRestartTest}
            onNewTest={handleNewTest}
          />
        </>
      )}

      <Footer />
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">About TypingMaster</h2>
        <p className="text-gray-400 leading-relaxed">
          TypingMaster is a distraction-free typing speed test designed to help you improve your typing skills.
          With real-time statistics, customizable settings, and a clean interface, you can focus entirely on
          your practice. Track your WPM, accuracy, and progress over time.
        </p>
      </div>
    </section>
  );
}

function InstructionsSection() {
  return (
    <section id="instructions" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">How to Use</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Configure', desc: 'Select your preferred duration, difficulty, font size, and theme.' },
            { step: '2', title: 'Type', desc: 'Start typing the displayed text. The timer begins on your first keystroke.' },
            { step: '3', title: 'Review', desc: 'View your results including WPM, accuracy, and typing grade.' },
          ].map((item) => (
            <div key={item.step} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 text-center">
              <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
