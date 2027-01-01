// The same five sample transactions in the CSV and JSON examples.
export const columns = [
  'ID Transaksi', 'Tanggal', 'Nama', 'Umur', 'Kota', 'Kategori',
  'Produk', 'Jumlah', 'Harga Satuan', 'Diskon (%)', 'Pembayaran',
]

export const transactions = [
  ['TRX-0001', '2026-01-01', 'Rehan Putra', 25, 'Jakarta', 'Komputer', 'Laptop Pro 14', 2, 12499000, 5, 'Transfer'],
  ['TRX-0002', '2026-01-01', 'Budi Saputra', 27, 'Bandung', 'Audio', 'Earbuds Lite', 1, 349000, 0, 'QRIS'],
  ['TRX-0003', '2026-01-01', 'Nadya Prasetya', 35, 'Surabaya', 'Aksesori', 'Mouse Nirkabel', 1, 195000, 20, 'Kartu debit'],
  ['TRX-0004', '2026-01-01', 'Arif Pradana', 27, 'Medan', 'Ponsel', 'Ponsel A5', 1, 2999000, 0, 'Transfer'],
  ['TRX-0005', '2026-01-02', 'Fajar Hartono', 52, 'Malang', 'Layar', 'Monitor 24 inci', 1, 1860000, 0, 'Dompet digital'],
]

export function asJson([id, tanggal, nama, umur, kota, kategori, produk, jumlah, harga, diskon, metode]) {
  return {
    id, tanggal,
    pelanggan: { nama, umur, lokasi: { kota } },
    produk: { kategori, nama: produk, harga },
    jumlah,
    pembayaran: { metode, diskon_persen: diskon },
  }
}

export function excelRow(record) {
  const row = [...record]
  row[1] = row[1].split('-').reverse().join('/')
  row[8] = 'Rp' + row[8].toLocaleString('id-ID')
  row[9] += '%'
  return row
}
