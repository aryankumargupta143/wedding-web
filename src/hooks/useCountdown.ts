import { useEffect, useState } from "react";
import { WEDDING } from "../utils/site";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

/**
 * Calculates the live countdown to the wedding date, updating every second.
 */
export function useCountdown(target: Date = WEDDING.date): CountdownState {
  const [state, setState] = useState<CountdownState>(() => calculate(target));

  useEffect(() => {
    const interval = setInterval(() => setState(calculate(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  return state;
}

function calculate(target: Date): CountdownState {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isComplete: false };
}
