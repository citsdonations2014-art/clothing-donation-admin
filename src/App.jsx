import AuthLayout from "./components/Layout/AuthLayout";
import ChangePassword from "./pages/Auth/ChangePassword";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ResetPassword from "./pages/Auth/ResetPassword";

export default function App() {
  return (
    <div>
      <AuthLayout>
        <Register />
        {/* <Login /> */}
        {/* <ForgotPassword /> */}
        {/* <ResetPassword /> */}
        {/* <ChangePassword /> */}
      </AuthLayout>
    </div>
  );
}
