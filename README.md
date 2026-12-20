# B18 PROMO RECAP V1.1

Dashboard untuk merekap transaksi B18 berdasarkan **Description** dan **Amt**.

## Cara menggunakan
1. Buka website GitHub Pages.
2. Di Excel, blok seluruh tabel transaksi termasuk baris judul kolom.
3. Tekan **Ctrl+C**.
4. Klik kotak paste di dashboard lalu tekan **Ctrl+V**.
5. Klik **Proses Data**. Shortcut **Ctrl+Enter** di kotak paste juga bisa digunakan.
6. Gunakan filter Description, Brand, dan tanggal untuk menyaring hasil.

Header **Description** dan **Amt.** dikenali otomatis. Kolom seperti Remarks, Payment, Payment Details, dan Current Credit Balance tidak dipakai untuk perhitungan.

## Fitur
- Mengelompokkan Description yang sama (tidak membedakan huruf besar/kecil dan spasi berulang).
- Menghitung jumlah transaksi per Description.
- Menghitung Total Amt bersih, subtotal positif, dan subtotal negatif.
- Filter pencarian Description, Brand, dan tanggal.
- Melihat detail transaksi per Description atau seluruh transaksi.
- Export Excel menjadi dua sheet: Rekap Description dan Detail Transaksi.

## Catatan
- Nilai positif dan negatif Amt dijumlahkan sesuai tanda aslinya.
- Data yang ditempel diproses di browser pengguna; tidak dikirim ke server.
- Export Excel memerlukan library Excel dari CDN, sehingga koneksi internet diperlukan untuk fitur export.
