"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  weekday: "short",
  month: "short",
  day: "numeric",
});

export function PersistentClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  const dateTime = now?.toISOString();

  return (
    <div className="field-clock" title="Arizona does not observe daylight saving time">
      <span className="field-clock__sun" aria-hidden="true">&#9788;</span>
      <span>
        <time dateTime={dateTime}>{now ? formatter.format(now) : "--:--:--"}</time>
        <small>{now ? dateFormatter.format(now) : "Arizona time"} &middot; Phoenix MST</small>
      </span>
    </div>
  );
}
