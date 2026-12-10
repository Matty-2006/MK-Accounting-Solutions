// Inicia la API con un MongoDB embebido (sirve si no tienes MongoDB instalado).
// Los datos se guardan en backend/.mongo-data y se conservan entre reinicios.
import "dotenv/config";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { MongoMemoryServer } from "mongodb-memory-server";

process.chdir(fileURLToPath(new URL(".", import.meta.url)));
process.env.MONGOMS_DOWNLOAD_DIR ||= fileURLToPath(new URL("./node_modules/.cache/mongodb-memory-server", import.meta.url));

const dbPath = fileURLToPath(new URL("./.mongo-data", import.meta.url));
mkdirSync(dbPath, { recursive: true });

const mongo = await MongoMemoryServer.create({
  instance: { dbPath, storageEngine: "wiredTiger", port: 27018 }
});

process.env.MONGO_URI = mongo.getUri("mk_accounting");
process.env.JWT_SECRET ||= "solo-para-desarrollo-local";

await import("./server.js");
