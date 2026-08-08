import { MongoClient, Db } from "mongodb";

export class MongoConnection {
  private static client: MongoClient;
  private static database: Db;

  static async connect(): Promise<void> {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
    const dbName = process.env.MONGO_DB || "polizas";

    this.client = new MongoClient(uri);
    await this.client.connect();
    this.database = this.client.db(dbName);
    console.log(`MongoDB conectado a la base "${dbName}"`);
  }

  static db(): Db {
    if (!this.database) {
      throw new Error(
        "MongoDB no está conectado. Llama a MongoConnection.connect() primero."
      );
    }
    return this.database;
  }

  static async close(): Promise<void> {
    await this.client?.close();
  }
}
