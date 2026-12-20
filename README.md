# B18 PROMO RECAP V2.1

Dashboard untuk merekap transaksi B18 dari data yang ditempel langsung dari Excel.

## Cara menggunakan
1. Di Excel, blok seluruh tabel transaksi termasuk judul kolom.
2. Tekan **Ctrl+C**.
3. Klik kotak paste di dashboard, lalu tekan **Ctrl+V**.
4. Klik **Proses Data** atau tekan **Ctrl+Enter**.
5. Gunakan filter Description, Brand, dan tanggal untuk menyaring hasil.

## Rekap kategori otomatis
Dashboard menggabungkan transaksi ke kategori:
- **DEPOSIT**: semua Description yang mengandung kata Deposit sebagai kata utuh.
- **WITHDRAW**: semua Description yang mengandung kata Withdraw sebagai kata utuh.
- **REFERRAL**: semua transaksi Referral digabung menjadi satu kategori.
- **TAMBAH COIN**: transaksi dengan Description mengandung `From Account ID` dan Remarks mengandung `Top Up Agent Credit` digabung menjadi satu kategori.
- **KUPON MINGGUAN**: semua transaksi yang mengandung nama Kupon Mingguan digabung menjadi satu kategori, termasuk variasi kode kupon dan nama akun.
- **BONUS CASHBACK**: semua Description yang mengandung kata **Cashback** digabung menjadi satu kategori, baik ada kata Bonus di depannya maupun tidak (misalnya Cashback Sabung Ayam, Cashback Slot, Live Casino, dan Sportsbook).
- **BONUS ROLLINGAN**: seluruh transaksi Bonus Rollingan digabung.
- **BONUS DEPO 20% SLOT**: seluruh transaksi Bonus Depo 20% Slot digabung.
- **BONUS NEW MEMBER 100% SLOT**: seluruh transaksi Bonus New Member 100% Slot digabung.
- Bonus lain otomatis menjadi kategori tambahan berdasarkan nama bonus sebelum kode klaim dan nama akun.

Pengelompokan berlaku di tabel Rekap Kategori dan Rekap Description. Detail Transaksi tetap menyimpan setiap baris Description aslinya. Kata Bonus yang hanya muncul sebagai bagian nama akun (misalnya Deposit B18Bonus333) tidak akan mengubah transaksi Deposit menjadi kategori bonus.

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
