# Website Statis Hotel Sejahtera

## Deskripsi Proyek
Website statis Hotel Sejahtera dibuat untuk memenuhi tugas Project
mata kuliah Web Programming. Website memiliki dua aktor utama yaitu
Admin dan Konsumen.

Website ini hanya menampilkan desain dan simulasi sistem
tanpa menggunakan database.

---

## Aktor dan Hak Akses

### 1. Admin
- Login ke sistem
- Mengelola data kamar
- Mengelola fasilitas hotel
- Melihat data pemesanan dan pembayaran

### 2. Konsumen
- Melihat jenis kamar
- Melihat fasilitas hotel
- Melakukan pemesanan kamar
- Melihat riwayat pemesanan dan pembayaran

---

## Keamanan Data
Keamanan diterapkan menggunakan konsep:
- Session berbasis `sessionStorage`
- Validasi role pengguna
- Proteksi halaman berdasarkan hak akses
- Pemisahan halaman Admin dan Konsumen

Walaupun bersifat statis, sistem ini telah menerapkan
konsep dasar keamanan web.

---

## Teknologi yang Digunakan
- HTML5
- CSS3
- Bootstrap 5
- JavaScript (Client-side)

---

## Catatan
Website ini dibuat untuk tujuan pembelajaran
dan tidak menggunakan database maupun backend server.