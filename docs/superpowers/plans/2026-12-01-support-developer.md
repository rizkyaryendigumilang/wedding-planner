# Support Developer (Opsi B) Implementation Plan

**Goal:** Menambahkan fitur dukungan sukarela **Support Developer ❤️** (Bank BCA `3030603728`) secara bersih dan tidak mengganggu melalui kartu kontekstual di `/help` & tab **Sistem & PWA**, serta akses halus via modal dari footer sidebar desktop & drawer mobile.

**Architecture:** Satu modul data/helper murni (`src/lib/supportDeveloper.js`) sebagai sumber tunggal informasi rekening, logika visibilitas peran, dan penyalinan clipboard yang aman, digunakan oleh satu komponen UI reusable (`src/components/SupportDeveloper.jsx`) yang mengekspor `SupportDeveloperCard` dan `SupportDeveloperModal`.

**Tech Stack:** React 19, Tailwind CSS, Framer Motion, Lucide React, Sonner, Vitest.

**Spec:** [2026-12-01-support-developer-design.md](file:///c:/Users/rizky/Documents/Dev/wedding-planner/docs/superpowers/specs/2026-12-01-support-developer-design.md)

## Global Constraints
- Tidak ada skema billing/paywall/langganan dan tidak ada pop-up otomatis.
- Tidak ditampilkan di Dashboard, Anggaran, Kado & Angpao, tab Rekening & QRIS, Mode Kios (`/kiosk`), maupun akun Panitia/WO (`isPanitia`).
- Naskah dan nomor rekening tepat: **Bank BCA**, No. Rekening **`3030603728`** (tanpa nama `a.n.`).

---

### Task 1: Modul Data, Visibilitas & Clipboard Helper (TDD)
- **Files:** Create `src/lib/supportDeveloper.js`, Create `tests/support-developer.test.js`
- [x] Tulis unit test untuk konstanta `SUPPORT_DEVELOPER_INFO`, `shouldShowSupportDeveloper`, dan `copySupportAccountNumber`.
- [x] Implementasikan `src/lib/supportDeveloper.js`.
- [x] Jalankan `npx vitest run tests/support-developer.test.js`.

### Task 2: Komponen UI `SupportDeveloperCard` & `SupportDeveloperModal`
- **Files:** Create `src/components/SupportDeveloper.jsx`
- [x] Implementasikan `SupportDeveloperCard` (mendukung `compact` prop, tombol Salin 1-klik dengan state "Tersalin", haptic, dan toast).
- [x] Implementasikan `SupportDeveloperModal` (menggunakan `AnimatePresence`, `useModalA11y`, `modalBackdropVariants`, `modalDialogVariants`).

### Task 3: Integrasi pada 3 Titik UI (Opsi B)
- **Files:** Modify `src/pages/HelpSupport.jsx`, Modify `src/pages/Settings.jsx`, Modify `src/components/Layout.jsx`
- [x] Pasang `SupportDeveloperCard` di bagian bawah `HelpSupport.jsx` (terjaga oleh `shouldShowSupportDeveloper({ isPanitia })`).
- [x] Pasang `SupportDeveloperCard` (mode `compact`) di tab `sistem` pada `Settings.jsx`.
- [x] Pasang aksi halus "Dukung Developer" (ikon `Heart`) di footer sidebar desktop & drawer mobile pada `Layout.jsx` untuk membuka `SupportDeveloperModal`.

### Task 4: Verifikasi Menyeluruh
- [x] Jalankan `npm test`, `npm run lint`, dan `npm run build`.
