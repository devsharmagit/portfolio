"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/data";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

/** Live clock in Dev's timezone. Renders a placeholder on the server to avoid a hydration mismatch. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [parts, setParts] = useState<[string, string] | null>(null);

  useEffect(() => {
    const update = () => {
      const [h, m] = formatter.format(new Date()).split(":");
      setParts([h, m]);
    };
    update();
    const timer = window.setInterval(update, 10_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={`tabular-nums ${className}`}>
      {parts ? parts[0] : "--"}
      <span className="animate-blink">:</span>
      {parts ? parts[1] : "--"} {site.timeZoneLabel}
    </span>
  );
}
