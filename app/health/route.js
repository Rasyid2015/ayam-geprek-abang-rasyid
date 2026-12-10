import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return Response.json({
      status: "ok",
      database: "terhubung",
      waktu: new Date().toISOString(),
    });
  } catch (e) {
    return Response.json(
      { status: "error", database: "gagal terhubung", pesan: e.message },
      { status: 503 }
    );
  }
}
