"use client";

import { RoundTag } from "@/Components/main/RoundTag";
import { HeaderNav } from "@/Components/main/HeaderNav";
import { PokerTable } from "@/Components/main/PokerTable";
import { MainWrapper } from "@/Components/Mainwrapper";
import { PlayerActions } from "@/Components/main/PlayerActions";
import { useInitPlayers } from "@/hooks/useInitPlayers";

const Page = () => {
    useInitPlayers()

    return (
        <MainWrapper>
            <HeaderNav />
            <div className="flex flex-1 gap-8">
                <div className="flex w-fit flex-col min-h-full gap-4">
                    <PokerTable />
                    <div className="flex flex-col flex-1 items-center gap-4 w-full p-4 bg-foreground/10 rounded-xl">
                        <div className="flex w-full flex-col items-center text-white pb-4 border-b border-white/10">
                            <h1 className="text-xl">ประวัติการ Bet</h1>
                            <h1 className="text-sm text-poker-gold">
                                Bet Histories
                            </h1>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1 gap-8">
                    <RoundTag />
                    <PlayerActions />
                </div>
            </div>
        </MainWrapper>
    );
};

export default Page;
