import { MongoClient, Db } from "mongodb";
import { POSTER_TEMPLATES } from "@/data/posterTemplates";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
  _mongoInitialized?: boolean;
};

let warnedMissing = false;

export async function getMongoDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    if (!warnedMissing) {
      warnedMissing = true;
      console.error(
        "[HappyQR MongoDB Error] Missing MONGODB_URI environment variable. Database features will be unavailable."
      );
    }
    return null;
  }

  try {
    if (!globalForMongo._mongoClientPromise) {
      const client = new MongoClient(uri);
      globalForMongo._mongoClientPromise = client.connect();
    }

    const client = await globalForMongo._mongoClientPromise;
    const dbName = process.env.MONGODB_DB || "happyqr";
    const db = client.db(dbName);

    if (!globalForMongo._mongoInitialized) {
      globalForMongo._mongoInitialized = true;
      await ensureSetup(db);
    }

    return db;
  } catch (err) {
    console.error("[HappyQR MongoDB Connection Error]:", err);
    return null;
  }
}

async function ensureSetup(db: Db) {
  try {
    await db.collection("users").createIndex({ email: 1 }, { unique: true });
    await db.collection("events").createIndex({ created_at: -1 });
    await db.collection("events").createIndex({ type: 1 });
    await db.collection("events").createIndex({ user_id: 1 });
    await db.collection("events").createIndex({ anon_id: 1 });
    await db.collection("contact_messages").createIndex({ created_at: -1 });

    const settingsCol = db.collection<{ _id: string; value: unknown }>("settings");
    await settingsCol.updateOne(
      { _id: "limits" },
      {
        $setOnInsert: {
          _id: "limits",
          value: {
            anon: { single: 3, bulk: 0, poster: 0, uploads: 0 },
            free: { single: 10, bulk: 5, poster: 2, uploads: 3 },
            pro: { single: 100, bulk: 100, poster: 10, uploads: 25 },
          },
        },
      },
      { upsert: true }
    );

    await settingsCol.updateOne(
      { _id: "features" },
      {
        $setOnInsert: {
          _id: "features",
          value: {
            bulk_enabled: true,
            poster_enabled: true,
            uploads_enabled: true,
            signups_enabled: true,
          },
        },
      },
      { upsert: true }
    );

    const deletedDoc = await settingsCol.findOne({ _id: "deleted_posters" });
    const deletedSlugs = new Set<string>(Array.isArray(deletedDoc?.value) ? (deletedDoc.value as string[]) : []);

    const postersCol = db.collection("posters");
    await postersCol.createIndex({ slug: 1 }, { unique: true, sparse: true });
    for (const p of POSTER_TEMPLATES) {
      if (deletedSlugs.has(p.id)) continue;
      await postersCol.updateOne(
        { slug: p.id },
        {
          $set: {
            slug: p.id,
            name: p.name,
            useCase: p.useCase,
            file: p.file,
            qrBox: p.qrBox,
            recommendedTypes: p.recommendedTypes,
            isBuiltIn: true,
          },
          $setOnInsert: { created_at: new Date() },
        },
        { upsert: true }
      );
    }
  } catch (err) {
    console.error("[HappyQR MongoDB Setup Warning]:", err);
  }
}
