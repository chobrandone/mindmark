// Local development PostgreSQL server (no system install needed).
// Usage: npm run db:local   (leave it running in its own terminal)
import EmbeddedPostgres from "embedded-postgres";
import { existsSync } from "node:fs";
import path from "node:path";

const dataDir = path.resolve(".local-db");
const pg = new EmbeddedPostgres({ databaseDir: dataDir, user: "postgres", password: "postgres", port: 5433, persistent: true });

const fresh = !existsSync(dataDir);
if (fresh) await pg.initialise();
await pg.start();
try { await pg.createDatabase("mindmark"); } catch { /* already exists */ }
console.log("PostgreSQL ready on localhost:5433 (database: mindmark). Press Ctrl+C to stop.");

const stop = async () => { await pg.stop(); process.exit(0); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
