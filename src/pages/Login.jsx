import React, { useState } from "react";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { loginWithGoogle } from "../firebase/auth";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function getFriendlyError(err) {
  const code = err?.code || "";
  if (code === "auth/popup-closed-by-user") {
    return "Sign-in window was closed before completing login.";
  }
  if (code === "auth/popup-blocked") {
    return "Popup was blocked by your browser. Please allow popups and try again.";
  }
  if (code === "auth/cancelled-popup-request") {
    return "";
  }
  if (code === "auth/unauthorized-domain") {
    return "This domain is not authorized for Google Sign-In in Firebase Console.";
  }
  return code
    ? code.replace("auth/", "").replaceAll("-", " ")
    : "Google sign-in failed. Please try again.";
}

export default function Login({ onBackToHome }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleGoogleLogin() {
    setError("");
    setBusy(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      const msg = getFriendlyError(err);
      if (msg) setError(msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-glow glow-one" />
      <div className="login-glow glow-two" />
      <div className="login-grid-bg" />

      <div className="login-card">
        <div className="login-brand-row">
          <img src="/mocoplayer.png" alt="Moco Player" className="login-logo" />
          <span className="eyebrow">
            <ShieldCheck size={14} /> ADMIN ACCESS
          </span>
        </div>

        <h1>
          Moco Player
          <br />
          <span>Manager</span>
        </h1>
        <p className="login-subtitle">
          Sign in with your authorized Google account to manage live sliders, app releases, and remote configurations.
        </p>

        {error && <div className="error-box" role="alert">{error}</div>}

        <button
          type="button"
          className="google-login-btn"
          onClick={handleGoogleLogin}
          disabled={busy}
        >
          {busy ? (
            <>
              <Loader2 size={18} className="spin-icon" />
              <span>Signing in with Google...</span>
            </>
          ) : (
            <>
              <GoogleIcon />
              <span>Continue with Google</span>
            </>
          )}
        </button>

        <div className="login-security-note">
          Google Sign-In only. Write access requires an admin role configured in Firebase.
        </div>

        {onBackToHome && (
          <button
            type="button"
            className="login-back-btn"
            onClick={onBackToHome}
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </button>
        )}
      </div>
    </main>
  );
}
