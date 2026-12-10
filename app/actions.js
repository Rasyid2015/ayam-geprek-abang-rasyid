"use server";

import { revalidatePath } from "next/cache";
import { ensureTable } from "@/lib/db";

export async function tambahProduk(formData) {
  const nama = String(formData.get("nama") || "").trim();
  const harga = parseInt(String(formData.get("harga") || "0"), 10);
  const deskripsi = String(formData.get("deskripsi") || "").trim();

  if (!nama || Number.isNaN(harga) || harga < 0) return;

  const sql = await ensureTable();
  await sql`INSERT INTO produk (nama, harga, deskripsi) VALUES (${nama}, ${harga}, ${deskripsi})`;
  revalidatePath("/");
}
