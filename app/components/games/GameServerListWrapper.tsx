"use client";

import GameServerList, { type GameServerListProps } from "./GameServerList";

export default function GameServerListWrapper(props: GameServerListProps) {
  return <GameServerList {...props} />;
}
