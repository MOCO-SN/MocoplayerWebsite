import React from "react";
import {
  FlaskConical,
  Home,
  Image,
  LayoutDashboard,
  LogOut,
  Settings,
  RefreshCw,
} from "lucide-react";

export default function Sidebar({ page, setPage, onLogout, user }) {
  const items = [
    {
      id: "home",
      label: "Home Page",
      icon: Home,
    },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "sliders",
      label: "Sliders",
      icon: Image,
    },
    {
      id: "updates",
      label: "Updates",
      icon: RefreshCw,
    },
    {
      id: "beta",
      label: "Beta",
      icon: FlaskConical,
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
    },
  ];

  const initials = (user?.displayName || user?.email || "A")
    .charAt(0)
    .toUpperCase();

  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/mocoplayer.png" alt="Moco Player" className="brand-mark" />
        <div>
          <strong>Moco Player</strong>
          <span>Admin Manager</span>
        </div>
      </div>

      <nav aria-label="Admin navigation">
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={page === id ? "nav-item active" : "nav-item"}
            onClick={() => setPage(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        {user && (
          <div className="sidebar-user">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || "Admin"}
                className="sidebar-avatar"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="sidebar-avatar-fallback">{initials}</div>
            )}
            <div className="sidebar-user-info">
              <strong>{user.displayName || "Administrator"}</strong>
              <span>{user.email || "Google Account"}</span>
            </div>
          </div>
        )}

        <button
          type="button"
          className="nav-item logout"
          onClick={onLogout}
        >
          <LogOut size={18} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
