import { MongoClient } from "mongodb";

const local_uri: any = "mongodb://localhost:27017/";
const main_uri: any =
    "mongodb+srv://goforg:6XCBj3MrwRkvm0Lk@cluster0.sj1g8.mongodb.net/";

const demoUri: string =
    "mongodb+srv://tastyquest02_db_user:2FVBI9bkU8FsGDDE@cluster0.pmsy5w7.mongodb.net/";

let cacheClient: MongoClient | null = null;

export async function connectDB() {
    if (cacheClient) {
        return { client: cacheClient };
    }

    try {
        const client = new MongoClient(local_uri);
        await client.connect();
        cacheClient = client;

        return { client: cacheClient };
    } catch (err) {
        throw new Error("Failed to connect to MongoDB");
    }
}

export function getClient() {
    if (!cacheClient) {
        throw new Error("MongoDB database connection not established");
    }
    return cacheClient;
}