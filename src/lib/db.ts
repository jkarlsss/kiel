import { neon } from "@neondatabase/serverless";

function getSql() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return neon(databaseUrl);
}

export async function checkDatabaseConnection() {
  const sql = getSql();
  const [result] = await sql`SELECT current_database() AS database, now() AS connected_at`;

  return result;
}
