import { MongoClient, type Db } from "mongodb"

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error("Please add your MongoDB URI to .env.local")
  }

  const client = new MongoClient(uri)
  const db = client.db("scalable_app")

  cachedClient = client
  cachedDb = db

  return { client, db }
}
