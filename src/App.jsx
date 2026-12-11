import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "./components/Layout/AuthLayout";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ResetPassword from "./pages/Auth/ResetPassword";
import { ToastProvider } from "./components/ui/Toast/Toast";
import ChangePassword from "./pages/MyProfile/ChangePassword";
import Profile from "./pages/MyProfile/Profile";
import MyDonation from "./pages/MyDonation/MyDonation";
import Tracking from "./pages/Tracking/Tracking";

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
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-donations" element={<MyDonation />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </ToastProvider>
  );
}
