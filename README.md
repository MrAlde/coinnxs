# B18 PROMO RECAP V1.2

Dashboard untuk merekap transaksi B18 dari data yang ditempel langsung dari Excel.

## Cara menggunakan
1. Di Excel, blok seluruh tabel transaksi termasuk judul kolom.
2. Tekan **Ctrl+C**.
3. Klik kotak paste di dashboard, lalu tekan **Ctrl+V**.
4. Klik **Proses Data** atau tekan **Ctrl+Enter**.
5. Gunakan filter Description, Brand, dan tanggal untuk menyaring hasil.

## Rekap kategori otomatis
Dashboard menampilkan empat kelompok:
- **DEPOSIT**: semua Description yang mengandung kata Deposit.
- **WITHDRAW**: semua Description yang mengandung kata Withdraw.
- **BONUS ROLLINGAN**: semua Description yang mengandung frasa Bonus Rollingan.
- **BONUS DEPO 20% SLOT**: semua Description yang mengandung frasa Bonus Depo 20% Slot.

Setiap kategori menampilkan jumlah **ID unik** dari kolom **Remarks**, jumlah baris transaksi, dan total nominal **Amt**. Remarks kosong tidak dihitung sebagai ID; nominal setiap baris tetap dijumlahkan. ID Remarks yang sama dihitung satu kali untuk jumlah ID.

## Rekap dan export
- Rekap Description: Description identik digabung, dengan jumlah transaksi, total Amt bersih, subtotal positif, dan subtotal negatif.
- Detail transaksi menampilkan Date & Time, Brand, Description, Remarks/ID, dan Amt.
- Export Excel berisi tiga sheet: Rekap Kategori, Rekap Description, dan Detail Transaksi.

## Catatan
- Kolom Current Credit Balance, Remarks, Payment, dan Payment Details tidak digunakan dalam perhitungan nominal; Remarks hanya digunakan untuk menghitung ID unik.
- Nilai positif dan negatif Amt dijumlahkan sesuai tanda aslinya.
- Data yang ditempel diproses di browser pengguna; tidak dikirim ke server.
- Export Excel memerlukan library Excel dari CDN, sehingga koneksi internet diperlukan untuk fitur export.
