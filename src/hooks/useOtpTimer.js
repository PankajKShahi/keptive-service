import { useState, useEffect, useCallback } from 'react';

export const useOtpTimer = (initialTime = 30) => {
  const [timer, setTimer] = useState(initialTime);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else {
      setCanResend(true);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const resetTimer = useCallback(() => {
    setTimer(initialTime);
    setCanResend(false);
  }, [initialTime]);

  return { timer, canResend, resetTimer };
};