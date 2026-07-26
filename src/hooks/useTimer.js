import { useState, useEffect, useCallback, useRef } from 'react';

export function useTimer(durationMinutes) {
  const [timeRemaining, setTimeRemaining] = useState(durationMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const initialDuration = useRef(durationMinutes * 60);

  useEffect(() => {
    initialDuration.current = durationMinutes * 60;
    setTimeRemaining(durationMinutes * 60);
    setIsRunning(false);
    setIsFinished(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [durationMinutes]);

  const start = useCallback(() => {
    if (isRunning || isFinished) return;
    setIsRunning(true);
    startTimeRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, initialDuration.current - elapsed);
      setTimeRemaining(remaining);
      if (remaining <= 0) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsRunning(false);
        setIsFinished(true);
      }
    }, 100);
  }, [isRunning, isFinished]);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimeRemaining(initialDuration.current);
    setIsRunning(false);
    setIsFinished(false);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    timeRemaining,
    isRunning,
    isFinished,
    start,
    stop,
    reset,
    totalDuration: initialDuration.current,
  };
}
