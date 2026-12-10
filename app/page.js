import { ensureTable } from "@/lib/db";
import { tambahProduk } from "./actions";

export const dynamic = "force-dynamic";

// ====== GANTI DENGAN DATA ANDA ======
const NAMA_MAHASISWA = "Muhammad Rasyid Mulya";
const NIM = "241011700911";
// ====================================

const rupiah = (n) => "Rp" + new Intl.NumberFormat("id-ID").format(n);

export default async function Home() {
  let produk = [];
  let galat = null;
  try {
    const sql = await ensureTable();
    produk = await sql`SELECT id, nama, harga, deskripsi FROM produk ORDER BY id DESC`;
  } catch (e) {
    galat = e.message;
  }

  return (
    <main className="wrap">
      <header>
        <p className="kicker">KATALOG PRODUK</p>
        <h1>Ayam Geprek Abang Rasyid</h1>
        <p className="sub">Ayam geprek renyah dengan sambal pedas khas, siap bikin nagih.</p>
      </header>

      <div className="grid">
        <section className="card">
          <h2>Tambah produk</h2>
          <p className="muted">Data disimpan ke database Postgres.</p>
          <form action={tambahProduk}>
            <label>Nama produk</label>
            <input name="nama" placeholder="Contoh: Ayam Geprek Original" required />
            <label>Harga (Rp)</label>
            <input name="harga" type="number" min="0" placeholder="15000" required />
            <label>Deskripsi</label>
            <textarea name="deskripsi" rows="3" placeholder="Keterangan singkat produk" />
            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <section>
          <div className="row">
            <h2>Daftar produk</h2>
            <span className="muted">{produk.length} produk</span>
          </div>
          {galat && <p className="error">Database belum terhubung: {galat}</p>}
          <ul className="list">
            {produk.length === 0 && !galat && (
              <li className="muted">Belum ada produk. Tambahkan lewat formulir.</li>
            )}
            {produk.map((p) => (
              <li key={p.id}>
                <div className="row">
                  <strong>{p.nama}</strong>
                  <strong>{rupiah(p.harga)}</strong>
                </div>
                {p.deskripsi && <span className="muted">{p.deskripsi}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer>
        <span>Dibuat oleh {NAMA_MAHASISWA}, NIM {NIM}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
