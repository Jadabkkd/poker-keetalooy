import { LoaderCircle } from "lucide-react";

export const RoundTag = () => {
    return (
        <div className="flex w-full flex-col gap-4">
            <div className="flex w-full justify-between items-center">
                <div className="flex flex-col text-white">
                    <h1 className="text-xl font-semibold tracking-wider">
                        รอบการเล่น
                    </h1>
                    <h2 className="text-xs text-white/50">ขี้ตะโหล่ย Round</h2>
                </div>
                <div className="flex text-poker-goldlight gap-2 w-48 border border-poker-gold items-center justify-center px-4 rounded-xl bg-poker-gold/20 py-2">
                    <div className="flex w-2 h-2 bg-poker-goldlight rounded-full relative">
                        <div className="flex absolute w-full h-full rounded-full bg-poker-goldlight animate-ping"></div>
                    </div>
                    <h1 className="font-semibold text-sm tracking-wider">
                        รอบ Preflop
                    </h1>
                </div>
            </div>
            <div className="flex w-full min-h-px bg-white/10">

            </div>
        </div>
    );
};
