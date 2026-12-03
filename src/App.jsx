import AuthLayout from "./components/Layout/AuthLayout";
import ChangePassword from "./pages/Auth/ChangePassword";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ResetPassword from "./pages/Auth/ResetPassword";
import { ToastProvider } from "./components/ui/Toast/Toast";

const authPages = {
  "/register": Register,
  "/login": Login,
  "/forgot-password": ForgotPassword,
  "/reset-password": ResetPassword,
  "/change-password": ChangePassword,
};

export default function App() {
  const AuthPage = authPages[window.location.pathname] ?? Register;

  return (
    <ToastProvider>
      <div>
        <AuthLayout>
          <AuthPage />
        </AuthLayout>
      </div>
    </ToastProvider>
  );
}
