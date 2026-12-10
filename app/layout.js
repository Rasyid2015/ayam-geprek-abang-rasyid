import "./globals.css";

export const metadata = {
  title: "Ayam Geprek Abang Rasyid",
  description: "Katalog produk UMKM Ayam Geprek Abang Rasyid",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
