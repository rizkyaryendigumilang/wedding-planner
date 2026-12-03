import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../lib/auth";
import { LOGO_URL } from "../lib/icons";
import {
  MIN_NEW_PASSWORD_LENGTH,
  validateFirstPasswordChange,
} from "../lib/passwordPolicy";

/**
 * Halaman Wajib Ganti Kata Sandi (First-Login Temporary Password Gate)
 * ---------------------------------------------------------------------------
 * Ditampilkan otomatis ketika pengguna masuk menggunakan akun yang masih
 * ditandai `must_change_password = true`. Pengguna wajib menyetel kata sandi
 * pribadi baru sebelum bisa masuk ke dashboard.
 */
export default function ForceChangePassword() {
  const {
    user,
    mustChangePassword,
    completeFirstPasswordChange,
    logout,
  } = useAuth();
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Buat Kata Sandi Baru — Wedding Planner";
  }, []);

  if (!mustChangePassword) {
    return <Navigate to="/" replace />;
  }

  const hasMinLength = newPassword.length >= MIN_NEW_PASSWORD_LENGTH;
  const isDifferentFromOld = Boolean(newPassword) && newPassword !== oldPassword;
  const isConfirmed = Boolean(newPasswordConfirm) && newPassword === newPasswordConfirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const check = validateFirstPasswordChange({
      oldPassword,
      newPassword,
      newPasswordConfirm,
    });
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setBusy(true);
    try {
      await completeFirstPasswordChange({
        oldPassword,
        newPassword,
        newPasswordConfirm,
      });
      toast.success("Kata sandi baru berhasil disimpan! Selamat datang di Wedding Planner.");
      navigate("/", { replace: true });
    } catch (err) {
      const serverMsg =
        err?.response?.data?.oldPassword?.message ||
        err?.response?.data?.password?.message ||
        err?.response?.message ||
        err?.message;
      setError(
        serverMsg ||
          "Kata sandi sementara salah atau terjadi kendala jaringan. Silakan periksa kembali."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] grid place-items-center bg-canvas dark:bg-night px-5 py-10">
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-20 w-80 h-80 rounded-full bg-rose-500/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-brass-400/15 blur-3xl" />
      </div>

      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-rose-600 to-rose-700 p-2.5 shadow-glow grid place-items-center border border-white/20">
            <img
              src={LOGO_URL}
              alt="Logo Wedding Planner"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="font-display text-xl font-semibold mt-3 text-ink dark:text-stone-50">
            Buat Kata Sandi Baru
          </h1>
          <p className="text-xs text-ink-muted mt-1 max-w-xs leading-relaxed">
            Demi keamanan data pernikahan Anda, ganti kata sandi sementara terlebih dahulu sebelum masuk ke dashboard.
          </p>
        </div>

        <div className="rounded-3xl bg-canvas-card dark:bg-night-card border border-line dark:border-night-line p-6 shadow-soft space-y-5">
          {/* Info Akun Aktif */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-canvas-sunken/70 dark:bg-night-sunken/70 border border-line dark:border-night-line">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 grid place-items-center shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-ink dark:text-stone-100 truncate">
                {user?.name || user?.username || "Akun Anda"}
              </p>
              <p className="text-[11px] text-ink-muted truncate">
                {user?.email}
                {user?.partner_role ? ` • ${user.partner_role}` : ""}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="temp-password"
                className="block text-[13px] font-medium text-ink-muted dark:text-stone-300 mb-1.5"
              >
                Kata Sandi Sementara (Saat Ini)
              </label>
              <div className="relative">
                <input
                  id="temp-password"
                  type={showOld ? "text" : "password"}
                  autoComplete="current-password"
                  autoFocus
                  required
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Masukkan kata sandi sementara"
                  className="field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowOld((v) => !v)}
                  aria-label={showOld ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-ink-faint hover:text-ink dark:hover:text-stone-200 transition"
                >
                  {showOld ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="block text-[13px] font-medium text-ink-muted dark:text-stone-300 mb-1.5"
              >
                Kata Sandi Baru
              </label>
              <div className="relative">
                <input
                  id="new-password"
                  type={showNew ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={`Minimal ${MIN_NEW_PASSWORD_LENGTH} karakter`}
                  className="field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  aria-label={showNew ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-ink-faint hover:text-ink dark:hover:text-stone-200 transition"
                >
                  {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirm-new-password"
                className="block text-[13px] font-medium text-ink-muted dark:text-stone-300 mb-1.5"
              >
                Konfirmasi Kata Sandi Baru
              </label>
              <div className="relative">
                <input
                  id="confirm-new-password"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={newPasswordConfirm}
                  onChange={(e) => setNewPasswordConfirm(e.target.value)}
                  placeholder="Ketik ulang kata sandi baru"
                  className="field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-ink-faint hover:text-ink dark:hover:text-stone-200 transition"
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Indikator Syarat Kata Sandi */}
            <div className="grid grid-cols-1 gap-1.5 pt-0.5 text-[11px]">
              <div
                className={`flex items-center gap-1.5 ${
                  hasMinLength ? "text-emerald-600 dark:text-emerald-400" : "text-ink-faint"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>Minimal {MIN_NEW_PASSWORD_LENGTH} karakter</span>
              </div>
              <div
                className={`flex items-center gap-1.5 ${
                  isDifferentFromOld ? "text-emerald-600 dark:text-emerald-400" : "text-ink-faint"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>Berbeda dari kata sandi sementara</span>
              </div>
              <div
                className={`flex items-center gap-1.5 ${
                  isConfirmed ? "text-emerald-600 dark:text-emerald-400" : "text-ink-faint"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>Konfirmasi kata sandi cocok</span>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs leading-relaxed">
                <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-glow active:scale-[0.985] transition disabled:opacity-50"
            >
              {busy ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Menyimpan kata sandi…
                </>
              ) : (
                <>
                  <KeyRound size={15} /> Simpan &amp; Masuk ke Dashboard
                </>
              )}
            </button>
          </form>

          <div className="pt-3 border-t border-line dark:border-night-line flex justify-center">
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-rose-600 dark:hover:text-rose-400 transition"
            >
              <LogOut size={13} /> Keluar dari akun ini
            </button>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
