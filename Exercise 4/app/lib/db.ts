import { MongoClient, type Db, type Collection } from "mongodb";

let clientPromise: Promise<MongoClient> | null = null;
let database: Db | null = null;

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
  }

  const client = await clientPromise;

  if (!database) {
    database = client.db(process.env.MONGODB_DB ?? "todo_app");
  }

  return { client, db: database };
}

export async function getTodoCollection(): Promise<Collection> {
  const { db } = await connectToDatabase();
  return db.collection("todos");
}
