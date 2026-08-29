import { NumericFormat } from "react-number-format";
import { Coins } from "lucide-react";


const PokerTableHead = ()=>{
    return (
        <div className="flex w-full justify-between items-center">
            <span className="text-xs flex items-center gap-1 px-2 py-1.5 rounded font-semibold tracking-wider bg-poker-darkgreen/50 text-poker-goldlight border border-poker-goldlight">
                <Coins className="w-4 h-auto" />
                {"ยอดกองกลางรวม (Total Pot)"}
            </span>
            <div className="flex items-center gap-6 text-xs px-4 py-2 rounded-full bg-background/40 text-white">
                <div className="flex items-center gap-1">
                    <span>Max Bet:</span>
                    <NumericFormat 
                    defaultValue={1}
                    className="w-12 h-6 rounded border border-white/30 outline-none px-2 text-poker-goldlight font-semibold tracking-widest" />
                </div>
                <div className="flex items-center gap-1">
                    <span>Max Pot:</span>
                    <NumericFormat 
                    defaultValue={20}
                    className="w-12 h-6 rounded border border-white/30 outline-none px-2 text-poker-goldlight font-semibold tracking-widest" />
                </div>
            </div>
        </div>
    )
}

export const PokerTable = () => {
    return (
        <div className="flex justify-between min-w-180 flex-col gap-2 p-4 rounded-2xl border-4 border-poker-goldlight/50 min-h-75 h-75 poker-table-bg">
            <PokerTableHead/>
            <div className="flex text-poker-goldlight w-full justify-center items-center">
                <h1 className="text-7xl font-semibold">฿0</h1>
            </div>
            <div className="grid grid-cols-3 text-white px-4 py-2 bg-background/40 rounded-xl">
                <div className="flex flex-col w-full items-center gap-0.5 text-xs tracking-wide">
                    <h1 className="text-white/50">จำนวนขี้ตะโหล่ย</h1>
                    <h1 className="text-[13px] font-semibold">3 คน</h1>
                </div>
                <div className="flex flex-col w-full items-center gap-0.5 text-xs tracking-wide">
                    <h1 className="text-white/50">คนที่หนังเหนียว{" (เคี่ยวไม่เข้า)"}</h1>
                    <h1 className="text-[13px] font-semibold text-monit-green px-2 py-0.5 rounded bg-monit-green/10">3 คน</h1>
                </div>
                <div className="flex flex-col w-full items-center gap-0.5 text-xs tracking-wide">
                    <h1 className="text-white/50">ยอด Bet สูงสุดรอบนี้</h1>
                    <h1 className="text-[13px] font-semibold text-poker-goldlight px-2 py-0.5 rounded bg-poker-goldlight/10">฿0</h1>
                </div>
            </div>
        </div>
    );
};
