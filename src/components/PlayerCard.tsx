import type { Player } from "../types/player";

interface Props {
    player: Player;
}

export default function PlayerCard({ player }: Props) {
    return (
        <div className="group rounded-sm border border-[var(--mlb-silver)] bg-white p-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:cursor-pointer">

            {/* IMAGE */}
            <div className="mb-4 flex h-52 items-center justify-center rounded-xl bg-gradient-to-b from-gray-50 to-gray-100 p-3">
                <img
                    src={player.imageUrl}
                    alt={player.name}
                    className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
            </div>

            {/* HEADER */}
            <div className="mb-2 flex items-start justify-between gap-2">
                <h2 className="text-lg font-bold leading-tight text-[var(--mlb-navy)]">
                    {player.name}
                </h2>

                <span className="rounded-sm bg-gray-200 px-2.5 py-1 text-xs font-semibold ">
                    {player.position}
                </span>
            </div>

            {/* META */}
            <div className="space-y-2 text-sm ">

                <div className="flex items-center justify-between">
                    <span>{player.height_weight}</span>
                    <span>{player.age}</span>
                </div>

                <div className="flex items-center gap-4">
                    <span>
                        Bats <strong>{player.bats}</strong>
                    </span>

                    <span>
                        Throws <strong>{player.throws}</strong>
                    </span>
                </div>
            </div>
        </div>
    );
}