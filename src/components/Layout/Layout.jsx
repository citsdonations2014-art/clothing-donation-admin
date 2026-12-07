import Header from "../Header/Header.jsx";
import Sidebar from "../Sidebar/Sidebar.jsx";

export default function Layout({ children, onLogout, headerProps, role }) {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-background)] text-[var(--color-text)] sm:flex-row">
      <Sidebar role={role} />

      <main className="flex min-w-0 flex-1 flex-col gap-6">
        <Header {...headerProps} onLogout={onLogout ?? headerProps?.onLogout} />
        <section className="min-w-0 flex-1">{children}</section>
      </main>
    </div>
  );
}
