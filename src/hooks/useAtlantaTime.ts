import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/New_York",
});

export const useAtlantaTime = (): string => {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    let timer: number;

    // Re-arm on each minute boundary so the clock does not drift.
    const tick = () => {
      setTime(formatter.format(new Date()));
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000));
    };

    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return time;
};
