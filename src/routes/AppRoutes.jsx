import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Loader from "../components/common/Loader";
import ProtectedRoute from "./ProtectedRoute";

import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";

import NotFound from "../components/error/NotFound";

// ==========================
// Lazy Loaded Pages
// ==========================

const Login = lazy(() => import("../pages/auth/Login"));
const ForgotPassword = lazy(() =>
  import("../pages/auth/ForgotPassword")
);
const ResetPassword = lazy(() =>
  import("../pages/auth/ResetPassword")
);

const Dashboard = lazy(() =>
  import("../pages/dashboard/Dashboard")
);

const Procurement = lazy(() =>
  import("../pages/procurement/Procurement")
);

const ProcurementDetailsPage = lazy(() =>
  import("../pages/procurement/ProcurementDetailsPage")
);

const Vendors = lazy(() =>
  import("../pages/vendors/Vendors")
);

const VendorProfile = lazy(() =>
  import("../pages/vendors/VendorProfile")
);

const Risk = lazy(() =>
  import("../pages/risk/Risk")
);

const Compliance = lazy(() =>
  import("../pages/compliance/Compliance")
);

const Audit = lazy(() =>
  import("../pages/audit/Audit")
);

const Reports = lazy(() =>
  import("../pages/reports/Reports")
);

const Notifications = lazy(() =>
  import("../pages/notifications/Notifications")
);

const ApprovalWorkbench = lazy(() =>
  import("../pages/approval/ApprovalWorkbench")
);

const Settings = lazy(() =>
  import("../pages/settings/Settings")
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>

        {/* ===================== */}
        {/* Public Routes */}
        {/* ===================== */}

        <Route element={<AuthLayout />}>

          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />

        </Route>

        {/* ===================== */}
        {/* Protected Routes */}
        {/* ===================== */}

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/procurement"
            element={<Procurement />}
          />

          <Route
            path="/procurement/:id"
            element={<ProcurementDetailsPage />}
          />

          <Route
            path="/vendors"
            element={<Vendors />}
          />

          <Route
            path="/vendors/:id"
            element={<VendorProfile />}
          />

          <Route
            path="/risk"
            element={<Risk />}
          />

          <Route
            path="/compliance"
            element={<Compliance />}
          />

          <Route
            path="/audit"
            element={<Audit />}
          />

          <Route
            path="/approvals"
            element={<ApprovalWorkbench />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

        {/* ===================== */}
        {/* 404 */}
        {/* ===================== */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </Suspense>
  );
};

export default AppRoutes;