"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function TodayHeading() {
  const today = useSyncExternalStore(
    subscribe,
    () => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date()),
    () => "Today",
  );

  return (
    <h1 className="font-serif text-[1.75rem] font-medium leading-tight lg:text-[2.125rem]">
      {today}
    </h1>
  );
}
