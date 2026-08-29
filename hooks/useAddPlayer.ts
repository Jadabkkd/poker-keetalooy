import { usePlayerStore } from "@/Stores/usePlayerStore"
import { PlayerProp } from "@/types/Player.type"

export const useAddPlayer = ()=>{
    const {setPlayer} = usePlayerStore()
    const getLatestPlayer =()=> usePlayerStore.getState().players

    const addPlayer = (player:PlayerProp)=>{
        const latestPlayer = [...getLatestPlayer()]
        const idx = latestPlayer.findIndex((p)=> p.id == player.id)
        if(idx === -1){
            setPlayer([
                ...latestPlayer,
                player
            ])
        }else{
            alert('ขี้ตะโหล่ยนี้อยู่ในโต๊ะแล้วว!!')
        }
    }

    return {addPlayer}
}