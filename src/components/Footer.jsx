import React from "react";
import { Mail, ShieldCheck, LogIn, LayoutDashboard } from "lucide-react";

export default function Footer({
  user,
  setPage,
  onNavigateSection,
  showUpdates = true,
}) {
  const handleNav = (sectionId) => {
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

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          {/* BRAND */}
          <div className="footer-brand-block">
            <button
              type="button"
              className="footer-brand-btn"
              onClick={() => handleNav("home")}
            >
              <img src="/mocoplayer.png" alt="Moco Player" className="footer-logo" />
              <span className="footer-brand-name">Moco Player</span>
              <span className="topnav-brand-tag">4K</span>
            </button>
            <p className="footer-tagline">
              Fast, private 4K hardware-accelerated media playback for Android.
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className="footer-nav" aria-label="Footer navigation">
            <button type="button" onClick={() => handleNav("home")}>
              Home
            </button>
            <button type="button" onClick={() => handleNav("features")}>
              Features
            </button>
            <button type="button" onClick={() => handleNav("download")}>
              Download
            </button>
            <button type="button" onClick={() => handleNav("beta")}>
              Beta
            </button>
            {showUpdates && (
              <button type="button" onClick={() => handleNav("changelog")}>
                Updates
              </button>
            )}
            <button type="button" onClick={() => setPage("privacy")}>
              Privacy
            </button>
          </nav>

          {/* ACTIONS */}
          <div className="footer-actions">
            <a
              href="mailto:mocoplayer@mocosn.in"
              className="footer-mail-link"
              title="Contact Us: mocoplayer@mocosn.in"
            >
              <Mail size={14} />
              <span>mocoplayer@mocosn.in</span>
            </a>

            <button
              type="button"
              className="footer-portal-btn"
              onClick={() => setPage(user ? "dashboard" : "login")}
            >
              {user ? (
                <>
                  <LayoutDashboard size={14} />
                  <span>Dashboard</span>
                </>
              ) : (
                <>
                  <LogIn size={14} />
                  <span>Sign in</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Moco Player. All rights reserved.
          </p>

          <div className="footer-trust-pill">
            <ShieldCheck size={13} />
            <span>Local-first · Zero personal tracking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
