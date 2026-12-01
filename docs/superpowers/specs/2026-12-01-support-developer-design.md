# Desain Fitur: Support Developer (Opsi B)

**Tanggal:** 2026-12-01  
**Ukuran pekerjaan:** Perubahan kecil (1 komponen reusable + integrasi di 3 titik UI)

## Tujuan & Latar Belakang
Menyediakan ruang apresiasi dan dukungan sukarela bagi pengguna yang merasa terbantu oleh aplikasi Wedding Planner, untuk membantu biaya operasional, pemeliharaan, dan pengembangan fitur baru.

## Non-Goals & Anti-Goals
- **Bukan skema billing/paywall/langganan:** tidak ada pembatasan fitur, badge "Pro", atau pengingat berulang.
- **Anti-spam:** tidak ada pop-up otomatis, banner melayang, atau notifikasi paksa.
- **Anti-bingung:** tidak muncul di halaman **Dashboard**, **Anggaran**, **Kado & Angpao**, tab **Rekening & QRIS** (milik mempelai), maupun **Mode Kios (`/kiosk`)** agar nomor rekening developer tidak pernah tertukar dengan rekening angpao pengantin dan tidak mengganggu operasional Hari-H.

## Pendekatan yang Dipertimbangkan
1. **Opsi A — Tenang & Kontekstual:** Hanya kartu di `/help` dan tab **Pengaturan → Sistem & PWA**. Paling minim, tetapi sulit ditemukan oleh pengguna yang jarang membuka halaman bantuan.
2. **Opsi B — Kontekstual + Akses Halus via Modal (Dipilih):** Menggabungkan kartu elegan di `/help` dan **Pengaturan → Sistem & PWA**, ditambah 1 tombol netral **"Dukung Developer"** di bagian bawah sidebar desktop dan drawer *"Menu lainnya"* mobile yang membuka modal ringkas berisi informasi rekening & tombol salin 1-klik.
3. **Opsi C — Dalam Aplikasi + GitHub:** Menambahkan info rekening di README dan catatan rilis GitHub publik. Tidak dipilih untuk menjaga informasi rekening tetap di dalam aplikasi saja.

## Rancangan Komponen & Penempatan
Satu komponen terpusat `src/components/SupportDeveloper.jsx` yang mengekspor:
- **`SupportDeveloperCard`** (dipakai di 2 tempat):
  1. [HelpSupport.jsx](file:///c:/Users/rizky/Documents/Dev/wedding-planner/src/pages/HelpSupport.jsx) (`/help`) — kartu penuh di bagian paling bawah setelah grid Helpdesk & Masukan.
  2. [Settings.jsx](file:///c:/Users/rizky/Documents/Dev/wedding-planner/src/pages/Settings.jsx) (tab **Sistem & PWA**) — kartu ringkas di bawah kartu Bantuan & Helpdesk.
- **`SupportDeveloperModal`** (dipicu secara manual dari 2 tempat di [Layout.jsx](file:///c:/Users/rizky/Documents/Dev/wedding-planner/src/components/Layout.jsx)):
  1. Footer sidebar desktop (tepat di bawah aksi *Bantuan & Dukungan*, ikon `Heart` tipis, warna netral).
  2. Drawer *"Menu lainnya"* mobile (tepat di bawah *Bantuan & Dukungan*).
  - Menggunakan pola aksesibilitas standar proyek (`useModalA11y`, `modalBackdropVariants`, `modalDialogVariants`, `triggerHaptic`, dan `sonner` toast).

## Konten & Interaksi (Default yang Diusulkan)
- Judul: **Support Developer ❤️**
- Teks copy persis mengikuti naskah pengguna.
- Kotak rekening terpisah yang kontras namun lembut:
  - **Bank BCA**
  - No. Rekening: **`3030603728`** (font `font-mono tabular-nums`, mudah dibaca)
  - Tombol **Salin** 1-klik (`navigator.clipboard.writeText("3030603728")` dengan fallback aman, berubah sementara menjadi *"Tersalin ✓"* + toast sukses).
- Footer miring: *Built with passion, maintained with your support.* ❤️
- **Keputusan default (dapat diubah):**
  - Ditampilkan untuk semua pengguna login normal (termasuk akun demo), **disembunyikan** di `/kiosk` (karena memang di luar `Layout`) dan tetap disembunyikan untuk peran `isPanitia` agar panitia acara fokus pada tugas operasional.
  - Tidak mencantumkan nama pemilik rekening (`a.n.`) kecuali Anda ingin menambahkannya.
