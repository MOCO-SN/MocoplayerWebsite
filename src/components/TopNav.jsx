import React, { useEffect, useState } from "react";
import {
  Download,
  FlaskConical,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  RefreshCw,
  Shield,
  Sliders as SlidersIcon,
  Smartphone,
  X,
} from "lucide-react";
import { logout } from "../firebase/auth";

export default function TopNav({
  user,
  setPage,
  activeSection = "home",
  onNavigateSection,
  showUpdates = true,
  isPrivacyPage = false,
  isAdmin = false,
  isBetaDeveloper = false,
}) {
  const canOpenDashboard = isAdmin || isBetaDeveloper;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", icon: Smartphone },
    { id: "features", label: "Features", icon: SlidersIcon },
    { id: "download", label: "Download", icon: Download },
    { id: "beta", label: "Beta", icon: FlaskConical },
    ...(showUpdates
      ? [{ id: "changelog", label: "Updates", icon: RefreshCw }]
      : []),
    { id: "privacy", label: "Privacy", icon: Shield },
  ];

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
      return;
    }
    setPage("home");
    setTimeout(() => {
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);
  };

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    setPage("home");
  };

  const initials = (user?.displayName || user?.email || "A")
    .charAt(0)
    .toUpperCase();

  return (
    <>
      <header className={`topnav ${scrolled ? "scrolled" : ""}`}>
        <div className="topnav-inner">
          {/* BRAND */}
          <button
            type="button"
            className="topnav-brand"
            onClick={() => handleNavClick("home")}
          >
            <img src="/mocoplayer.png" alt="Moco Player" className="topnav-logo" />
            <span className="topnav-brand-name">Moco Player</span>
            <span className="topnav-brand-tag">4K</span>
          </button>

          {/* DESKTOP NAV */}
          <nav className="topnav-links" aria-label="Primary navigation">
            {navItems.map(({ id, label }) => {
              const isActive = isPrivacyPage
                ? id === "privacy"
                : activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`topnav-link ${isActive ? "active" : ""}`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* ACTIONS */}
          <div className="topnav-actions">
            {user ? (
              <>
                <div className="topnav-user-chip" title={user.email || "Signed in"}>
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "Admin"}
                      className="topnav-avatar"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="topnav-avatar-fallback">{initials}</span>
                  )}
                  <span className="topnav-user-name">
                    {user.displayName?.split(" ")[0] || "Admin"}
                  </span>
                </div>

                {canOpenDashboard ? (
                  <button
                    type="button"
                    onClick={() => setPage(isAdmin ? "dashboard" : "beta-releases")}
                    className="topnav-btn primary"
                  >
                    <LayoutDashboard size={15} />
                    <span>{isAdmin ? "Dashboard" : "Beta Portal"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNavClick("beta")}
                    className="topnav-btn primary"
                  >
                    <FlaskConical size={15} />
                    <span>Beta</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="topnav-icon-btn danger"
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setPage("login")}
                className="topnav-btn primary"
              >
                <LogIn size={15} />
                <span>Sign in</span>
              </button>
            )}

            <button
              type="button"
              className="topnav-mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU SHEET */}
      {mobileMenuOpen && (
        <div
          className="topnav-mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="topnav-mobile-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems.map(({ id, label, icon: Icon }) => {
              const isActive = isPrivacyPage
                ? id === "privacy"
                : activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`topnav-mobile-item ${isActive ? "active" : ""}`}
                  onClick={() => handleNavClick(id)}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </button>
              );
            })}

            <div className="topnav-mobile-divider" />

            {user ? (
              <>
                {canOpenDashboard ? (
                  <button
                    type="button"
                    className="topnav-mobile-item"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setPage(isAdmin ? "dashboard" : "beta-releases");
                    }}
                  >
                    <LayoutDashboard size={17} />
                    <span>{isAdmin ? "Dashboard" : "Beta Portal"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="topnav-mobile-item"
                    onClick={() => handleNavClick("beta")}
                  >
                    <FlaskConical size={17} />
                    <span>Beta Program</span>
                  </button>
                )}
                <button
                  type="button"
                  className="topnav-mobile-item danger"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="topnav-mobile-item primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPage("login");
                }}
              >
                <LogIn size={17} />
                <span>Sign in with Google</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
