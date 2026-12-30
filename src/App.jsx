import React, { useEffect, useState } from "react";

import { onAuthStateChanged } from "firebase/auth";
import { onValue, ref } from "firebase/database";

import { auth } from "./firebase/firebase";
import { db } from "./firebase/firebase";

import { logout } from "./firebase/auth";
import { subscribeMyBetaStatus } from "./firebase/beta";
import { subscribeSliders } from "./firebase/sliders";

import Home from "./pages/Home";
import Login from "./pages/Login";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Dashboard from "./pages/Dashboard";
import Sliders from "./pages/Sliders";
import Updates from "./pages/Updates";
import BetaTesters from "./pages/BetaTesters";
import BetaReleases from "./pages/BetaReleases";
import BugReports from "./pages/BugReports";
import Settings from "./pages/Settings";

import Sidebar from "./components/Sidebar";
import AdminNotice from "./components/AdminNotice";

import "./App.css";

export default function App() {
  /* =========================================================
     AUTH
  ========================================================= */

  const [user, setUser] = useState(undefined);
  const [adminState, setAdminState] = useState({
    status: "idle", // "idle" | "checking" | "admin" | "denied"
    error: "",
  });
  const [betaState, setBetaState] = useState({
    status: "idle", // "idle" | "checking" | "approved" | "none"
  });
  const [adminCheckKey, setAdminCheckKey] = useState(0);

  /* =========================================================
     NAVIGATION
  ========================================================= */

  const [page, setPage] = useState(() => {
    if (typeof window !== "undefined") {
      const path = (window.location.pathname || "").toLowerCase();
      const hash = (window.location.hash || "").toLowerCase();
      if (path.includes("privacy") || hash.includes("privacy")) {
        return "privacy";
      }
    }
    return "home";
  });

  /* =========================================================
     SLIDERS
  ========================================================= */

  const [sliders, setSliders] = useState([]);

  /* =========================================================
     UPDATES
  ========================================================= */

  const [updates, setUpdates] = useState([]);

  /* =========================================================
     AUTH STATE
  ========================================================= */

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
      }
    );

    return unsubscribe;
  }, []);

  /* =========================================================
     ADMIN ROLE SUBSCRIPTION
  ========================================================= */

  useEffect(() => {
    if (!user) {
      setAdminState({ status: "idle", error: "" });
      return;
    }

    setAdminState({ status: "checking", error: "" });
    const adminRef = ref(db, `admins/${user.uid}`);

    const unsubscribe = onValue(
      adminRef,
      (snapshot) => {
        const data = snapshot.val();
        if (data && data.role === "admin") {
          setAdminState({ status: "admin", error: "" });
        } else {
          setAdminState({ status: "denied", error: "" });
        }
      },
      (error) => {
        console.error("Failed to verify admin role:", error);
        setAdminState({
          status: "denied",
          error:
            error?.message ||
            "Unable to verify admin role in Firebase Realtime Database.",
        });
      }
    );

    return unsubscribe;
  }, [user, adminCheckKey]);

  /* =========================================================
     BETA DEVELOPER ROLE SUBSCRIPTION
  ========================================================= */

  useEffect(() => {
    if (!user?.uid) {
      setBetaState({ status: "idle" });
      return;
    }

    setBetaState({ status: "checking" });
    const unsubscribe = subscribeMyBetaStatus(
      user.uid,
      (profile) => {
        setBetaState({
          status: profile?.status === "approved" ? "approved" : "none",
        });
      },
      () => {
        setBetaState({ status: "none" });
      }
    );

    return unsubscribe;
  }, [user?.uid, adminCheckKey]);

  /* =========================================================
     SLIDER REALTIME SUBSCRIPTION (Publicly accessible)
  ========================================================= */

  useEffect(() => {
    const unsubscribe = subscribeSliders(
      setSliders
    );

    return unsubscribe;
  }, []);

  /* =========================================================
     UPDATE REALTIME SUBSCRIPTION (Publicly accessible)
  ========================================================= */

  useEffect(() => {
    const updatesRef = ref(db, "updates");

    const unsubscribe = onValue(
      updatesRef,
      (snapshot) => {
        const data = snapshot.val() || {};

        const list = Object.entries(data).map(
          ([id, value]) => ({
            ...value,
            id,
          })
        );

        /*
         * Latest updated items first
         */
        list.sort((a, b) => {
          return (
            (b.updatedAt || b.createdAt || 0) -
            (a.updatedAt || a.createdAt || 0)
          );
        });

        setUpdates(list);
      },
      (error) => {
        console.error(
          "Failed to subscribe to updates:",
          error
        );

        setUpdates([]);
      }
    );

    return unsubscribe;
  }, []);
  /* =========================================================
     ROUTING REDIRECT EFFECT
  ========================================================= */

  useEffect(() => {
    if (user) {
      if (page === "login") {
        setPage("dashboard");
      }
    } else {
      if (page !== "home" && page !== "login" && page !== "privacy") {
        setPage("login");
      }
    }
  }, [user, page]);

  /* =========================================================
     LOADING
  ========================================================= */

  if (user === undefined) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-logo">
            M
          </div>

          <span>
            Loading Moco Player...
          </span>
        </div>
      </div>
    );
  }

  /* =========================================================
     ROUTING & LAYOUT
  ========================================================= */

  const isAdmin = adminState.status === "admin";
  const isBetaDeveloper = !isAdmin && betaState.status === "approved";

  // Public Home Page (accessible to everyone)
  if (page === "home") {
    return (
      <Home
        user={user}
        setPage={setPage}
        sliders={sliders}
        updates={updates}
        isAdmin={isAdmin}
        isBetaDeveloper={isBetaDeveloper}
      />
    );
  }

  // Public Privacy Policy Page (accessible to everyone)
  if (page === "privacy") {
    return (
      <PrivacyPolicy
        user={user}
        setPage={setPage}
      />
    );
  }

  // Public Login Page
  if (page === "login") {
    return <Login onBackToHome={() => setPage("home")} />;
  }

  // Admin pages (requires authentication)
  if (!user) {
    return <Login onBackToHome={() => setPage("home")} />;
  }

  // Wait while checking admin or beta developer role
  if (
    adminState.status === "checking" ||
    adminState.status === "idle" ||
    betaState.status === "checking" ||
    betaState.status === "idle"
  ) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-logo">
            M
          </div>
          <span>
            Verifying access...
          </span>
        </div>
      </div>
    );
  }

  // Show notice only when signed-in user is neither admin nor approved beta developer
  if (!isAdmin && !isBetaDeveloper) {
    return (
      <AdminNotice
        user={user}
        error={adminState.error}
        checking={adminState.status === "checking"}
        onRecheck={() => setAdminCheckKey((k) => k + 1)}
        onBackToHome={() => setPage("home")}
        onLogout={() => {
          logout();
          setPage("home");
        }}
      />
    );
  }

  const activePage = isBetaDeveloper
    ? page === "bug-reports"
      ? "bug-reports"
      : "beta-releases"
    : page;

  const pageCrumbLabel =
    activePage === "beta-releases"
      ? "Beta Releases"
      : activePage === "bug-reports"
      ? isBetaDeveloper
        ? "Report Bugs"
        : "Bug Reports"
      : activePage;

  return (
    <div className="app-shell">
      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <Sidebar
        page={activePage}
        setPage={setPage}
        user={user}
        isBetaDeveloper={isBetaDeveloper}
        onLogout={() => {
          logout();
          setPage("home");
        }}
      />

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="main">
        {/* ===================================================
            TOP BAR
        =================================================== */}

        <header className="topbar">
          <div className="topbar-left">
            <div className="mobile-brand">
              <img src="/mocoplayer.png" alt="Moco Player" className="mobile-logo" />
              <span>{isBetaDeveloper ? "Beta Portal" : "Moco Manager"}</span>
            </div>
            <div className="topbar-breadcrumb">
              <span className="topbar-root">{isBetaDeveloper ? "Beta Portal" : "Manager"}</span>
              <span className="topbar-sep">/</span>
              <span className="topbar-crumb">{pageCrumbLabel}</span>
            </div>
          </div>

          <div className="topbar-right">
            <nav className="topbar-quick-nav" aria-label="Quick links">
              <button
                type="button"
                onClick={() => setPage("home")}
                className="topbar-link-btn"
              >
                Live Site
              </button>
            </nav>

            <div className="connection">
              <span className="connection-dot" />
              Live
            </div>

            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || "Admin"}
                title={user.email || "Signed in"}
                className="topbar-avatar"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="topbar-avatar-fallback" title={user?.email || "Admin"}>
                {(user?.displayName || user?.email || "A").charAt(0).toUpperCase()}
              </div>
            )}
          </div>
        </header>

        {/* ===================================================
            CONTENT
        =================================================== */}

        <section className="content">
          {isBetaDeveloper ? (
            <>
              {activePage === "beta-releases" && (
                <BetaReleases
                  user={user}
                  updates={updates}
                  setPage={setPage}
                />
              )}

              {activePage === "bug-reports" && (
                <BugReports user={user} />
              )}
            </>
          ) : (
            <>
              {/* DASHBOARD */}

              {activePage === "dashboard" && (
                <Dashboard
                  sliders={sliders}
                  updates={updates}
                  user={user}
                  setPage={setPage}
                />
              )}

              {/* SLIDERS */}

              {activePage === "sliders" && (
                <Sliders
                  sliders={sliders}
                  user={user}
                />
              )}

              {/* UPDATES */}

              {activePage === "updates" && (
                <Updates
                  updates={updates}
                  user={user}
                />
              )}

              {/* BETA TESTERS */}

              {activePage === "beta" && (
                <BetaTesters
                  user={user}
                />
              )}

              {/* BUG REPORTS */}

              {activePage === "bug-reports" && (
                <BugReports
                  user={user}
                  isAdmin={true}
                />
              )}

              {/* SETTINGS */}

              {activePage === "settings" && (
                <Settings
                  user={user}
                />
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}