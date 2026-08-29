import { useListenClickOutside } from "@/hooks/useListenClickOutSide";
import { cn } from "@/libs/util";
import {
    User2,
    UserRoundPlus,
    X,
    Trash2,
    Check,
    LayerArrowUp,
    ArrowRight,
    Ban
} from "lucide-react";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { nanoid } from "nanoid";
import { PlayerProp } from "@/types/Player.type";
import { doAddPlayer } from "@/app/_actions/doPlayer";
import { useAddPlayer } from "@/hooks/useAddPlayer";
import { usePlayerStore } from "@/Stores/usePlayerStore";
import { NumericFormat } from "react-number-format";

export const PlayerRow = ({
    player,
    index,
    allPlayers,
}: {
    player: PlayerProp;
    index: number;
    allPlayers: number;
}) => {
    return (
        <div className="flex text-white flex-col gap-4 w-full p-4 rounded-2xl border border-white/10 bg-background">
            <div className="flex w-full justify-between pb-3 border-b border-white/10">
                <div className="flex gap-2 items-center">
                    <h1 className="flex px-3 py-1.5 text-sm rounded bg-poker-goldlight/10 text-poker-goldlight">
                        #{index + 1}
                    </h1>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <h1 className="text-lg font-semibold tracking-wider">
                                {player.name}
                            </h1>
                            <button className="p-1.5 group rounded hover:bg-monit-red/10 cursor-pointer">
                                <Trash2 className="text-white/30 w-4 h-auto group-hover:text-monit-red" />
                            </button>
                        </div>
                        <div className="flex gap-1 items-center text-xs">
                            {index === 0 && (
                                <h1 className="text-monit-red">Big Blind</h1>
                            )}
                            {index !== 0 && index + 1 !== allPlayers && (
                                <h1 className="text-white/50">Blind</h1>
                            )}
                            {index + 1 === allPlayers && (
                                <h1 className="text-monit-orange">
                                    Small Blind
                                </h1>
                            )}
                            <h1>|</h1>
                            <h1 className="text-monit-green">Active</h1>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="text-[11.2px] text-white/50 tracking-wider">
                        เดิมพันรอบนี้
                    </span>
                    <div className="flex px-3 gap-1 text-[13px] bg-foreground2 rounded text-white h-8 w-20 items-center">
                        <h1>฿</h1>
                        <h1 className="text-poker-goldlight font-semibold tracking-wider">
                            1
                        </h1>
                    </div>
                </div>
            </div>
            <div className="flex w-full justify-between">
                <div className="flex w-fit text-xs gap-4">
                    <button className="px-3 outline-none cursor-pointer opacity-50 hover:opacity-100 h-8 flex gap-2 items-center border border-white bg-white/10 rounded-xl">
                        <Check className="w-4 h-auto" />
                        <h1>Check</h1>
                    </button>
                    <button className="px-3 outline-none cursor-pointer opacity-50 hover:opacity-100 h-8 flex gap-2 items-center border border-monit-green bg-monit-green/10 rounded-xl text-monit-green">
                        <ArrowRight className="w-4 h-auto" />
                        <h1>Call</h1>
                    </button>
                    <div className="flex gap-2 items-center">
                        <NumericFormat 
                        defaultValue={1}
                        className="h-6 w-10 bg-foreground2 rounded border-white outline-none px-2 text-poker-goldlight" />
                        <button className="px-3 outline-none cursor-pointer opacity-50 hover:opacity-100 h-8 flex gap-2 items-center border border-poker-goldlight bg-poker-goldlight/10 rounded-xl text-poker-goldlight">
                            <LayerArrowUp className="w-4 h-auto" />
                            <h1>Raise</h1>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AddPlayer = ({
    isOpen,
    setIsOpen,
}: {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
    const contentRef = useRef<HTMLDivElement>(null);
    const [playerName, setPlayerName] = useState<string>("");
    const { addPlayer } = useAddPlayer();

    const handleAddPlayer = async () => {
        if (playerName) {
            const player: PlayerProp = {
                name: playerName,
                id: nanoid(15),
            };
            const res = await doAddPlayer(player);
            if (res.pass && res.data) {
                setIsOpen(false);
                addPlayer(res.data);
            } else {
                alert(res.msg);
            }
        }
    };

    useListenClickOutside({
        contentRef,
        toggler: setIsOpen,
    });
    return (
        <div
            className={cn(
                "hidden justify-center items-center w-screen h-screen fixed top-0 left-0 bg-background/10 backdrop-blur-sm z-1000",
                isOpen && "flex",
            )}
        >
            <div
                ref={contentRef}
                className="flex flex-col gap-8 w-120 p-8 bg-foreground2 rounded-2xl"
            >
                <div className="flex w-full justify-between items-center text-poker-gold">
                    <h1 className="flex gap-2 items-center text-lg">
                        <UserRoundPlus className="w-5 h-auto" />
                        เพิ่มผู้เล่นใหม่
                    </h1>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex outline-none p-2 rounded-full hover:bg-poker-gold/10"
                    >
                        <X className="w-4 h-auto" />
                    </button>
                </div>
                <div className="flex relative w-full">
                    <h1 className="absolute bottom-full text-xs text-white/50 mb-1.5">
                        ชื่อผู้เล่น
                    </h1>
                    <input
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        type="text"
                        className="w-full h-12 px-4 text-white text-[13px] bg-background border-transparent outline-none rounded-xl"
                    />
                </div>
                <button
                    onClick={handleAddPlayer}
                    className="flex w-full outline-none cursor-pointer hover:opacity-70 h-10 rounded-full justify-center items-center bg-monit-green text-white"
                >
                    เพิ่ม
                </button>
            </div>
        </div>
    );
};

export const PlayerActions = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { players } = usePlayerStore();
    return (
        <div className="flex flex-col gap-4 items-start p-6 h-full overflow-auto bg-foreground/10 rounded-xl">
            <div className="flex w-full justify-between items-center text-white">
                <div className="flex flex-col ">
                    <h1 className="flex gap-2 items-center text-xl font-semibold tracking-wider">
                        <User2 className="w-6 h-auto text-poker-gold" /> The
                        ขี้ตะโหล่ย's
                    </h1>
                    <h1 className="text-xs text-white/50">
                        All Kee Taa Looye {"(All Players)"}
                    </h1>
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="px-4 py-2 text-[13px] rounded-xl cursor-pointer hover:opacity-80 font-semibold tracking-wider bg-poker-gold"
                >
                    <h1>+ เพิ่มผู้เล่น</h1>
                </button>
            </div>
            {players.map((p, index) => {
                return (
                    <PlayerRow
                        key={index}
                        player={p}
                        index={index}
                        allPlayers={players.length}
                    />
                );
            })}
            <AddPlayer isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
    );
};
