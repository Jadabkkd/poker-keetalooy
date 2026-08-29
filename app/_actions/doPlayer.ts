'use server'

import { DB, PLAYERCOL } from "@/config/DB.config";
import { connectDB, getClient } from "@/libs/mongodb";
import { PlayerProp } from "@/types/Player.type";

interface passProp {
    pass: boolean;
    data?: PlayerProp;
    msg?: string;
}

interface passProps{
    pass: boolean;
    data?: PlayerProp[];
    msg?: string;
}

export const doAddPlayer = async (player: PlayerProp): Promise<passProp> => {
    try {
        await connectDB();
        const cli = getClient();
        const db = cli.db(DB);
        const col = db.collection<PlayerProp>(PLAYERCOL);
        player.name = player.name.trim()

        const oldData = await col.findOne({ id: player.id });
        if (oldData) {
            throw new Error("User is มีอยู่แล้ว");
        }

        await col.insertOne(player);
        delete player._id

        return {
            pass: true,
            data: player,
        };
    } catch (e) {
        return {
            pass: false,
            msg: e instanceof Error ? e.message : String(e),
        };
    }
};

export const doGetAllPlayers = async():Promise<passProps>=>{
    try {
        await connectDB();
        const cli = getClient();
        const db = cli.db(DB);
        const col = db.collection<PlayerProp>(PLAYERCOL);

        const data = await col.find({
            $or:[
                {isOut:{$exists:false}},
                {isOut:{$ne:false}}
            ]
        },{projection:{_id:0}}).toArray()

        return{
            pass:true,
            data
        }

    } catch (e) {
        return {
            pass: false,
            msg: e instanceof Error ? e.message : String(e),
        };
    }
}
