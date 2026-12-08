import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout/Layout.jsx";
import { useToast } from "../../components/ui/Toast/Toast.jsx";
import { logoutUser, restoreSessionUser } from "../../redux/index.js";

export default function Dashboard() {
  const dispatch = useDispatch();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const sectionTitles = {
    "/dashboard": "Dashboard",
  };
  const sectionTitle = sectionTitles[location.pathname];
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
    <Layout
      user={user}
      isCheckingSession={!user && !sessionChecked}
      isSigningOut={Boolean(user) && isLoading}
      onLogout={handleLogout}
    >
      {sectionTitle ? (
        <div className="px-6 py-5">
          <h1 className="text-heading-2 font-semibold text-[var(--color-primary-dark)]">
            {sectionTitle}
          </h1>
        </div>
      ) : null}
    </Layout>
  );
}
