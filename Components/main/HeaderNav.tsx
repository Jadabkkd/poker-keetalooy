"use client";

import { DateToString } from "@/libs/DateToString";
import { SpadeIcon, Clock10, Trophy } from "lucide-react";
import { useState, useEffect } from "react";

export const HeaderNav = () => {
    const [dateTime, setDateTime] = useState<Date | null>(null);

    useEffect(() => {
        setDateTime(new Date());
        const interval = setInterval(() => {
            setDateTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!dateTime) {
        return <h1 className="text-sm">Loading time...</h1>;
    }

    return (
        <div className="flex items-center w-full gap-8 justify-between py-4 min-h-12 border-b border-white/10 sticky top-0 left-0 bg-background z-1000">
            <div className="flex items-center gap-4">
                <SpadeIcon className="min-w-10 h-auto text-monit-green" />
                <div className="flex flex-col">
                    <h1 className="text-white text-xl font-semibold tracking-wider">Poker - ขี้ตะโหล่ย</h1>
                    <h2 className="text-sm text-poker-goldlight mt-0.5 tracking-wider">
                        โต๊ะนี้มีแต่เจ้าของไพ่ที่ได้
                    </h2>
                </div>
            </div>
            <div className="flex gap-2 items-center">
                <button className="flex items-center cursor-pointer outline-none gap-2 px-4 h-8 text-xs font-semibold rounded-xl tracking-wider text-white bg-poker-gold">
                    <Trophy className="w-4 h-auto" />
                    <h1>Ranking</h1>
                </button>
                <div className="flex w-52 px-3 h-8 gap-2 items-center bg-monit-green/10 rounded-xl text-[13px] font-semibold tracking-wider text-monit-blue">
                    <Clock10 className="w-5" />
                    <h1>{DateToString(dateTime, "DD-MM-YYYY HH:mm:ss")}</h1>
                </div>
            </div>
        </div>
    );
};
