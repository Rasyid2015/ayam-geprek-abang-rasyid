import { neon } from "@neondatabase/serverless";

// Kredensial HANYA dibaca dari environment variable.
// Neon menyediakan DATABASE_URL, Supabase biasanya POSTGRES_URL.
function getUrl() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("Environment variable DATABASE_URL belum diatur");
  return url;
}

export function getSql() {
  return neon(getUrl());
}

export async function ensureTable() {
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS produk (
      id SERIAL PRIMARY KEY,
      nama TEXT NOT NULL,
      harga INTEGER NOT NULL CHECK (harga >= 0),
      deskripsi TEXT DEFAULT '',
      dibuat_pada TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  return sql;
}
