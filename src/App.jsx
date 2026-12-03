import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import "sonner/dist/styles.css";
import { AuthProvider, useAuth } from "./lib/auth";
import { ThemeProvider, useTheme } from "./lib/theme";
import { WeddingProvider } from "./lib/weddingData";
import Layout from "./components/Layout";
import { Loading } from "./components/ui";
import ErrorBoundary from "./components/ErrorBoundary";
import SessionExpiredModal from "./components/SessionExpiredModal";

// Route Lazy Loading untuk memecah bundle menjadi chunk terpisah
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Rundown = lazy(() => import("./pages/Rundown"));
const Reception = lazy(() => import("./pages/Reception"));
const ReceptionKiosk = lazy(() => import("./pages/ReceptionKiosk"));
const Budget = lazy(() => import("./pages/Budget"));
const Gifts = lazy(() => import("./pages/Gifts"));
const Administration = lazy(() => import("./pages/Administration"));
const Vendors = lazy(() => import("./pages/Vendors"));
const Guests = lazy(() => import("./pages/Guests"));
const Seserahan = lazy(() => import("./pages/Seserahan"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Settings = lazy(() => import("./pages/Settings"));
const UserManagement = lazy(() => import("./pages/UserManagement"));
const Analytics = lazy(() => import("./pages/Analytics"));
const HelpSupport = lazy(() => import("./pages/HelpSupport"));
const Forbidden = lazy(() => import("./pages/system/Forbidden"));
const ServerError = lazy(() => import("./pages/system/ServerError"));
const Maintenance = lazy(() => import("./pages/system/Maintenance"));
const OfflineView = lazy(() => import("./pages/system/OfflineView"));
const Login = lazy(() => import("./pages/Login"));
const ForceChangePassword = lazy(() => import("./pages/ForceChangePassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const VerifyEmail = lazy(() => import("./pages/VerifyEmail"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageLoader() {
  return (
    <div className="min-h-[50vh] grid place-items-center">
      <Loading label="Memuat halaman…" />
    </div>
  );
}

/** Semua rute di bawah ini hanya untuk pengguna yang sudah masuk. */
function RequireAuth({ children, allowPasswordChange = false }) {
  const { isAuthed, ready, mustChangePassword } = useAuth();
  const location = useLocation();

  // Tunggu pemeriksaan sesi tersimpan agar tidak "berkedip" ke halaman login.
  if (!ready) return null;

  if (!isAuthed) return <Navigate to="/login" replace state={{ from: location }} />;

  // Paksa pengguna yang login dengan temporary password mengganti kata sandi terlebih dahulu.
  if (mustChangePassword && !allowPasswordChange) {
    return <Navigate to="/change-password" replace />;
  }

  return children;
}

/** Pembatasan akses finansial (Anggaran & Hadiah) khusus untuk Pengantin/Pemilik. */
function RequireBudgetAccess({ children }) {
  const { canViewBudget } = useAuth();
  if (!canViewBudget) return <Navigate to="/rundown" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/change-password"
          element={
            <RequireAuth allowPasswordChange>
              <ForceChangePassword />
            </RequireAuth>
          }
        />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route
          path="/kiosk"
          element={
            <WeddingProvider>
              <ReceptionKiosk />
            </WeddingProvider>
          }
        />
        <Route
          element={
            <RequireAuth>
              <WeddingProvider>
                <Layout />
              </WeddingProvider>
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="rundown" element={<Rundown />} />
          <Route path="reception" element={<Reception />} />
          <Route
            path="budget"
            element={
              <RequireBudgetAccess>
                <Budget />
              </RequireBudgetAccess>
            }
          />
          <Route
            path="gifts"
            element={
              <RequireBudgetAccess>
                <Gifts />
              </RequireBudgetAccess>
            }
          />
          <Route path="administration" element={<Administration />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="guests" element={<Guests />} />
          <Route path="seserahan" element={<Seserahan />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="settings" element={<Settings />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="help" element={<HelpSupport />} />
          <Route path="403" element={<Forbidden />} />
          <Route path="500" element={<ServerError />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="offline" element={<OfflineView />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

function ThemedToaster() {
  const { theme } = useTheme();
  return (
    <Toaster
      position="top-center"
      theme={theme}
      richColors
      closeButton
      mobileOffset={{ top: "16px", left: "16px", right: "16px" }}
      toastOptions={{
        className: "!font-sans !rounded-2xl !shadow-lift !border !border-line dark:!border-night-line !text-xs sm:!text-sm",
      }}
    />
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ThemedToaster />
        <AuthProvider>
          <SessionExpiredModal />
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
