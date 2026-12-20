# B18 PROMO RECAP V1.0

Repository ini sekarang digunakan untuk dashboard rekap promosi B18.

## Cara menggunakan
1. Buka website GitHub Pages.
2. Klik **Pilih File Excel**.
3. Pilih file .xlsx, .xls, atau .csv.
4. Aplikasi mendeteksi kolom **Description** dan **Amt** secara otomatis.

## Fitur
- Mengelompokkan Description yang sama (tidak membedakan huruf besar/kecil dan spasi berulang).
- Menghitung jumlah transaksi per Description.
- Menghitung Total Amt bersih, subtotal positif, dan subtotal negatif.
- Filter pencarian Description, Brand, dan tanggal.
- Melihat detail transaksi per Description atau seluruh transaksi.
- Export Excel menjadi dua sheet: Rekap Description dan Detail Transaksi.

## Catatan
- Current Credit Balance, Remarks, Payment, dan kolom lain tidak digunakan dalam perhitungan.
- Nilai positif dan negatif Amt dijumlahkan sesuai tanda aslinya.
- File diproses di browser pengguna; tidak dikirim ke server.
- Library Excel dimuat dari CDN, jadi koneksi internet diperlukan saat aplikasi dibuka.
