"use client";

import { Suspense } from "react";
import GameServerList from "./GameServerList";

function GameServerListFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] flex items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"
      />
      <span className="sr-only">Loading game servers…</span>
    </div>
  );
}

export default function GameServerListWrapper() {
  return (
    <Suspense fallback={<GameServerListFallback />}>
      <GameServerList />
    </Suspense>
  );
}
