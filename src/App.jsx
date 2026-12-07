import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "./components/Layout/AuthLayout";
import ChangePassword from "./pages/Auth/ChangePassword";
import Dashboard from "./pages/Dashboard/Dashboard";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ResetPassword from "./pages/Auth/ResetPassword";
import { ToastProvider } from "./components/ui/Toast/Toast";

const authPage = (page) => <AuthLayout>{page}</AuthLayout>;

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={authPage(<Register />)} />
        <Route path="/login" element={authPage(<Login />)} />
        <Route path="/forgot-password" element={authPage(<ForgotPassword />)} />
        <Route path="/reset-password" element={authPage(<ResetPassword />)} />
        <Route path="/change-password" element={authPage(<ChangePassword />)} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </ToastProvider>
  );
}
