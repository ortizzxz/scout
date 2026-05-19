import FilterPanel from "./FilterPanel";
import PlayerCard from "./PlayerCard";
import { mockPlayers } from "../data/mockPlayers";

export default function SearchPage() {
  return (
    <div className="flex min-h-screen w-full bg-[var(--mlb-cream)]">
      <aside className="w-80 p-4">
        <FilterPanel />
      </aside>

      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {mockPlayers.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
            />
          ))}
        </div>
      </main>
    </div>
  );
}