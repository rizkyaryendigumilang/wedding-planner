/**
 * Konfigurasi & helper untuk fitur Support Developer (dukungan sukarela).
 * Sumber tunggal agar teks, nomor rekening, aturan tampilan, dan aksi salin
 * konsisten di seluruh kartu dan modal.
 */

export const SUPPORT_DEVELOPER_INFO = Object.freeze({
  title: "Support Developer ❤️",
  paragraphs: [
    "Jika aplikasi ini bermanfaat dan membantu aktivitas kamu, kamu bisa ikut mendukung pengembangan aplikasi ini.",
    "Dukungan sekecil apa pun sangat berarti untuk membantu biaya operasional, maintenance, pengembangan fitur baru, dan menjaga aplikasi agar tetap bisa digunakan dengan baik.",
  ],
  ctaHeading: "Dukung pengembangan aplikasi:",
  bankName: "Bank BCA",
  accountNumber: "3030603728",
  closing:
    "Terima kasih sudah menggunakan aplikasi ini dan menjadi bagian dari perjalanan pengembangannya.",
  tagline: "Built with passion, maintained with your support. ❤️",
});

/**
 * Menentukan apakah blok Support Developer layak ditampilkan.
 * Disembunyikan dari peran panitia/WO dan Mode Kios agar fokus operasional tetap bersih.
 */
export function shouldShowSupportDeveloper({ isPanitia = false, isKiosk = false } = {}) {
  return !isPanitia && !isKiosk;
}

/**
 * Menyalin nomor rekening ke clipboard dengan fallback textarea untuk konteks non-HTTPS.
 */
export async function copySupportAccountNumber(
  accountNumber = SUPPORT_DEVELOPER_INFO.accountNumber
) {
  const value = String(accountNumber || "").trim();
  if (!value) return false;

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Lanjut ke fallback DOM jika tersedia
    }
  }

  if (typeof document !== "undefined" && document.body) {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return Boolean(copied);
    } catch {
      return false;
    }
  }

  return false;
}
