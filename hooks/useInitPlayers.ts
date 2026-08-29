import { doGetAllPlayers } from "@/app/_actions/doPlayer"
import { usePlayerStore } from "@/Stores/usePlayerStore"
import { PlayerProp } from "@/types/Player.type"
import { useEffect } from "react"

export const useInitPlayers = ()=>{
    const {setPlayer} = usePlayerStore()

    const getAllPlayer = async()=>{
        const res = await doGetAllPlayers()
        if(res.pass && res.data){
            const initPlayers:PlayerProp[] = res.data.map((player)=>{
                return {
                    ...player,
                    status:"active"
                }
            })

            setPlayer(res.data)
        }
    }

    useEffect(()=>{
        getAllPlayer()
    },[])
}