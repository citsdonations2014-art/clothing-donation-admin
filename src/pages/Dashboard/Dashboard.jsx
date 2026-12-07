import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout/Layout.jsx";
import { useToast } from "../../components/ui/Toast/Toast.jsx";
import { logoutUser } from "../../redux/index.js";

export default function Dashboard() {
  const dispatch = useDispatch();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const sectionTitles = {
    "/dashboard": "Dashboard",
  };
  const sectionTitle = sectionTitles[location.pathname];
  const user = useSelector((state) => state.auth.loginData?.user);
  const userRole = user?.role;
  const userName = user?.fullName || "User";
  const userInitial =
    userName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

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
      onLogout={handleLogout}
      role={userRole}
      headerProps={{
        title: "",
        subtitle: "",
        userName,
        userEmail: user?.email || "",
        userInitial,
        profileImage: user?.profileImage,
        onProfileClick: () => navigate("/profile"),
        onChangePasswordClick: () => navigate("/change-password"),
      }}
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
