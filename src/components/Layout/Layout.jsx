import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import { logoutUser, restoreSessionUser } from "../../redux/index.js";
import Sidebar from "../Sidebar/Sidebar.jsx";
import { useToast } from "../ui/Toast/Toast.jsx";

export default function Layout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const { isLoading, loginData, sessionChecked } = useSelector(
    (state) => state.auth,
  );
  const user = loginData?.user;

  useEffect(() => {
    if (!user && !sessionChecked && !isLoading) {
      dispatch(restoreSessionUser());
    }
  }, [dispatch, isLoading, sessionChecked, user]);

  const handleLogout = async () => {
    try {
      const response = await dispatch(logoutUser()).unwrap();
      toast.success(response.message || "Logged out successfully.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error?.message || "Unable to log out. Please try again.");
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-background)] text-[var(--color-text)] sm:flex-row">
      <Sidebar
        user={user}
        isCheckingSession={!user && !sessionChecked}
        isSigningOut={Boolean(user) && isLoading}
        onLogout={handleLogout}
      />
      <main className="min-w-0 flex-1 px-4 py-5 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
