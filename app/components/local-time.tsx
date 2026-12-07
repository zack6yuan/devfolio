"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "numeric",
  minute: "2-digit",
});

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

const getTime = () => fmt.format(new Date());
const getServerTime = () => "";

export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return (
    <span className="quiet" suppressHydrationWarning>
      {time ? `${time} local` : " "}
    </span>
  );
}
