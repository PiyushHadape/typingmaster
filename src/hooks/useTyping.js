import { useState, useCallback, useRef } from 'react';

export function useTyping(targetText) {
  const [typedText, setTypedText] = useState('');
  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [mistakeIndices, setMistakeIndices] = useState(new Set());
  const startTimeRef = useRef(null);

  const reset = useCallback(() => {
    setTypedText('');
    setCorrectChars(0);
    setIncorrectChars(0);
    setCurrentIndex(0);
    setHasStarted(false);
    setMistakeIndices(new Set());
    startTimeRef.current = null;
  }, []);

  const handleInput = useCallback((input) => {
    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
      setHasStarted(true);
    }

    const newTyped = input;
    setTypedText(newTyped);
    setCurrentIndex(newTyped.length);

    let correct = 0;
    let incorrect = 0;
    const newMistakes = new Set();

    for (let i = 0; i < newTyped.length; i++) {
      if (i < targetText.length && newTyped[i] === targetText[i]) {
        correct++;
      } else {
        incorrect++;
        newMistakes.add(i);
      }
    }

    setCorrectChars(correct);
    setIncorrectChars(incorrect);
    setMistakeIndices(newMistakes);
  }, [targetText]);

  const getElapsedTime = useCallback(() => {
    if (!startTimeRef.current) return 0;
    return Date.now() - startTimeRef.current;
  }, []);

  return {
    typedText,
    correctChars,
    incorrectChars,
    currentIndex,
    hasStarted,
    mistakeIndices,
    handleInput,
    reset,
    getElapsedTime,
  };
}
