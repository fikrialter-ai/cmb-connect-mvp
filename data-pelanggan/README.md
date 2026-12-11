# Folder Data Pelanggan CMB-Connect 2.0

Folder khusus ini disiapkan untuk menyimpan arsip rekap data kontak pelanggan yang masuk melalui fitur **Identitas Cepat B2B** (saat pelanggan beralih dari tahap **Detail pesanan** ke **Periksa penawaran**).

## 1. Cara Kerja di Mode Demo Saat Ini (`localStorage`)
- Modul kode pelanggan berada di folder `src/customer-data/`:
  - `customerStorage.js`: manajemen data pelanggan di `localStorage` (`cmb_connect_v2_customers` & `cmb_connect_v2_active_customer`) beserta fungsi ekspor CSV/JSON.
  - `CustomerLoginModal.jsx`: jendela pengisian identitas cepat (Nama Pemesan, No. WhatsApp, Nama Bengkel/Perusahaan, Kategori Pembeli).
  - `CustomerDirectoryPanel.jsx`: tab **Data pelanggan** pada Dashboard Staf (`#/staf`).
- Untuk menyimpan file rekap ke folder ini saat demo:
  1. Buka Dashboard Staf (`#/staf`) -> pilih tab **Data pelanggan**.
  2. Klik **Unduh CSV Pelanggan** (`CMB-Data-Pelanggan.csv`) atau **Unduh JSON** (`CMB-Data-Pelanggan.json`).
  3. Simpan file hasil unduhan ke dalam folder `data-pelanggan/` ini.

## 2. Siap Migrasi ke Supabase Kapan Saja
Jika nantinya ingin data dari HP pelanggan di Vercel terkumpul *real-time* lintas perangkat, jalankan skrip tabel pada `skema-supabase-pelanggan.sql` di SQL Editor Supabase. Struktur kolomnya sudah disesuaikan persis dengan `customerStorage.js`.
