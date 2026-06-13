// hooks/useTimer.js
import { useState, useEffect, useCallback, useRef } from 'react';

export const useTimer = (initialTime = 30, onTimeout) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isActive, setIsActive] = useState(true);
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (!isActive) return;
    if (timeLeft <= 0) {
      setIsActive(false);
      onTimeoutRef.current?.();
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, isActive]);

  const resetTimer = useCallback((newTime = initialTime) => {
    setTimeLeft(newTime);
    setIsActive(true);
  }, [initialTime]);

  const stopTimer = useCallback(() => setIsActive(false), []);
  const startTimer = useCallback(() => setIsActive(true), []);

  return { timeLeft, isActive, resetTimer, stopTimer, startTimer };
};