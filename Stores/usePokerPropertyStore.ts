import { create } from "zustand";

export interface PokerPropertyProp {
    roundIndex: number;
    totalPlayer: number;
    maxBet: number;
    currentBet: number;
    currentPlayer: number;
    eventPoint: number;
    maxPlayerPot: number;
    grandTotal: number;
}

interface PokerPropertyStoreProp {
    pokerProperty: PokerPropertyProp;
    setPokerProperty: (v: PokerPropertyProp) => void;
}

export const defaultPokerProperty: PokerPropertyProp = {
    roundIndex: 0,
    totalPlayer: 0,
    maxBet: 1,
    currentBet: 1,
    currentPlayer: 1,
    eventPoint: 0,
    maxPlayerPot: 1,
    grandTotal: 1,
};

export const usePokerPropertyStore = create<PokerPropertyStoreProp>((set) => ({
    pokerProperty: defaultPokerProperty,
    setPokerProperty: (pokerProperty) => set({ pokerProperty }),
}));
