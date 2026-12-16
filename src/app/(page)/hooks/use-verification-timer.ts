"use client";

import { useEffect, useState } from "react";

export const VERIFICATION_CODE_EXPIRES_IN_SECONDS = 3 * 60;

export function useVerificationTimer() {
  const [deadline, setDeadline] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  useEffect(() => {
    if (!deadline) return;
    function tick() {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemainingSeconds(seconds);
      if (!seconds) window.clearInterval(timer);
    }
    const timer = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline]);
  return {
    remainingSeconds,
    start: (seconds = VERIFICATION_CODE_EXPIRES_IN_SECONDS) => {
      setDeadline(Date.now() + seconds * 1000);
      setRemainingSeconds(seconds);
    },
    stop: () => {
      setDeadline(0);
      setRemainingSeconds(0);
    },
  };
}

export function formatVerificationTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
