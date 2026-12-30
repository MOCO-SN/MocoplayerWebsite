import React from "react";
import {
  Bug,
  FlaskConical,
  Home,
  Image,
  LayoutDashboard,
  LogOut,
  Settings,
  RefreshCw,
} from "lucide-react";

export default function Sidebar({
  page,
  setPage,
  onLogout,
  user,
  isBetaDeveloper = false,
}) {
  const items = isBetaDeveloper
    ? [
        {
          id: "home",
          label: "Home Page",
          icon: Home,
        },
        {
          id: "beta-releases",
          label: "Beta Releases",
          icon: FlaskConical,
        },
        {
          id: "bug-reports",
          label: "Report Bugs",
          icon: Bug,
        },
      ]
    : [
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
          id: "bug-reports",
          label: "Bug Reports",
          icon: Bug,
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
          <span>{isBetaDeveloper ? "Beta Developer" : "Admin Manager"}</span>
        </div>
      </div>

      <nav aria-label={isBetaDeveloper ? "Beta developer navigation" : "Admin navigation"}>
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
              <strong>
                {user.displayName || (isBetaDeveloper ? "Beta Developer" : "Administrator")}
              </strong>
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
