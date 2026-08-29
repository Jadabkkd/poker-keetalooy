export type PlayerStatusType = "active" | "fold" | "winner" | "lose"

export interface PlayerProp{
    name:string,
    id:string,
    bet_vol?:number
    _id?:any
    status?:PlayerStatusType
    isOut?:boolean,
}