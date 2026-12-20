# B18 PROMO RECAP V1.7

Dashboard untuk merekap transaksi B18 dari data yang ditempel langsung dari Excel.

## Cara menggunakan
1. Di Excel, blok seluruh tabel transaksi termasuk judul kolom.
2. Tekan **Ctrl+C**.
3. Klik kotak paste di dashboard, lalu tekan **Ctrl+V**.
4. Klik **Proses Data** atau tekan **Ctrl+Enter**.
5. Gunakan filter Description, Brand, dan tanggal untuk menyaring hasil.

## Rekap kategori otomatis
Dashboard mempertahankan empat kelompok utama yang dijumlahkan bersama:
- **DEPOSIT**: semua Description transaksi deposit.
- **WITHDRAW**: semua Description transaksi withdraw.
- **BONUS ROLLINGAN**: seluruh transaksi yang nama Description-nya mengandung Bonus Rollingan digabung menjadi satu total.
- **BONUS DEPO 20% SLOT**: seluruh transaksi yang nama Description-nya mengandung Bonus Depo 20% Slot digabung menjadi satu total.

Bonus lain di luar kelompok utama otomatis dibuat menjadi kategori tambahan berdasarkan nama bonus sebelum kode klaim dalam tanda kurung siku dan nama akun. Contohnya **BONUS NEW MEMBER 100% SLOT** mendapat satu baris sendiri; semua klaim bonus new member dengan ID dan nama akun berbeda digabung menjadi satu total. Jika ada jenis bonus baru lain, kategori tersebut ikut muncul otomatis. Pengelompokan ini berlaku di tabel Rekap Kategori maupun Rekap Description; tabel Detail Transaksi tetap menyimpan setiap baris aslinya.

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
