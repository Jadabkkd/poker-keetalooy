import { PlayerProp } from "@/types/Player.type"
import {create} from "zustand"

interface PlayerStoreProp{
    players:PlayerProp[]
    setPlayer:(v:PlayerProp[])=> void
}

export const usePlayerStore = create<PlayerStoreProp>((set)=>({
    players:[],
    setPlayer:(players)=> set({players})
}))