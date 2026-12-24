"use client";

import { useSyncExternalStore } from "react";

function getGreeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

const subscribe = () => () => {};

/**
 * "Good morning/afternoon/evening" in the *visitor's* timezone. Reading the clock on the
 * server would use the server's timezone, and Cache Components rejects `new Date()` there.
 * The server renders a neutral "Hello" and the browser swaps in the real greeting.
 */
export default function TimeGreeting() {
  const greeting = useSyncExternalStore(subscribe, getGreeting, () => "Hello");
  return <>{greeting}</>;
}
