import Sidebar from "../Sidebar/Sidebar.jsx";

export default function Layout({ user, isCheckingSession, isSigningOut, onLogout }) {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-background)] text-[var(--color-text)] sm:flex-row">
      <Sidebar
        user={user}
        isCheckingSession={isCheckingSession}
        isSigningOut={isSigningOut}
        onLogout={onLogout}
      />
    </div>
  );
}
