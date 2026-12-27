import React, { useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  LogOut,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

export default function AdminNotice({
  user,
  onLogout,
  onBackToHome,
  onRecheck,
  checking = false,
  error = "",
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyUid = () => {
    if (!user?.uid) return;
    navigator.clipboard?.writeText(user.uid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="login-page">
      <div className="login-glow glow-one" />
      <div className="login-glow glow-two" />
      <div className="login-grid-bg" />

      <div className="login-card notice-card">
        <div className="notice-icon-wrap">
          <ShieldAlert size={28} />
        </div>

        <span className="eyebrow notice-eyebrow">ACCESS RESTRICTED</span>
        <h1 className="notice-title">Admin Access Required</h1>
        <p className="notice-desc">
          Your Google account is signed in, but it does not have the{" "}
          <strong>admin</strong> role assigned in Firebase Realtime Database.
          Only administrators can view the dashboard.
        </p>

        <div className="notice-account-box">
          <div className="notice-account-row">
            <span className="notice-label">Signed-in account</span>
            <strong>{user?.email || "Unknown account"}</strong>
          </div>

          <div className="notice-account-row">
            <span className="notice-label">User UID</span>
            <div className="notice-uid-row">
              <code className="notice-uid">{user?.uid || "—"}</code>
              {user?.uid && (
                <button
                  type="button"
                  className="notice-copy-btn"
                  onClick={handleCopyUid}
                >
                  {copied ? (
                    <>
                      <Check size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="error-box" role="alert">
            {error}
          </div>
        )}

        <div className="notice-help-box">
          To grant access, add{" "}
          <code>{"{ \"role\": \"admin\" }"}</code> under{" "}
          <code>/admins/{user?.uid || "<uid>"}</code> in Firebase Realtime
          Database.
        </div>

        <div className="notice-actions">
          {onRecheck && (
            <button
              type="button"
              className="primary"
              onClick={onRecheck}
              disabled={checking}
              style={{ width: "100%" }}
            >
              <RefreshCw size={15} className={checking ? "spin-icon" : ""} />
              <span>{checking ? "Checking access..." : "Check Access Again"}</span>
            </button>
          )}

          <div className="notice-secondary-actions">
            <button
              type="button"
              className="secondary"
              onClick={onBackToHome}
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>

            <button
              type="button"
              className="secondary danger"
              onClick={onLogout}
            >
              <LogOut size={15} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
