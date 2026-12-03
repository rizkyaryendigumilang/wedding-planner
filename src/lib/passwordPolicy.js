/**
 * Kebijakan & validasi penggantian kata sandi wajib untuk akun
 * yang pertama kali masuk memakai kata sandi sementara.
 */

export const MIN_NEW_PASSWORD_LENGTH = 8;

/**
 * Mengembalikan true jika pengguna wajib mengganti kata sandi sebelum mengakses dashboard.
 */
export function requiresPasswordChange(user) {
  return Boolean(user?.must_change_password);
}

/**
 * Validasi masukan penggantian kata sandi sementara -> kata sandi pribadi baru.
 * Mengembalikan { valid: boolean, error: string }.
 */
export function validateFirstPasswordChange({
  oldPassword = "",
  newPassword = "",
  newPasswordConfirm = "",
} = {}) {
  if (!oldPassword) {
    return { valid: false, error: "Masukkan kata sandi sementara yang Anda gunakan saat masuk." };
  }

  if (!newPassword || newPassword.length < MIN_NEW_PASSWORD_LENGTH) {
    return {
      valid: false,
      error: `Kata sandi baru minimal ${MIN_NEW_PASSWORD_LENGTH} karakter.`,
    };
  }

  if (newPassword === oldPassword) {
    return {
      valid: false,
      error: "Kata sandi baru tidak boleh sama dengan kata sandi sementara.",
    };
  }

  if (newPassword !== newPasswordConfirm) {
    return {
      valid: false,
      error: "Konfirmasi kata sandi baru tidak cocok.",
    };
  }

  return { valid: true, error: "" };
}
