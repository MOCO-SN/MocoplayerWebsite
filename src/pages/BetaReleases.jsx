import React, { useEffect, useState } from "react";
import {
  Bug,
  Calendar,
  Download,
  ExternalLink,
  FlaskConical,
  HardDrive,
  Package,
  Sparkles,
} from "lucide-react";
import { subscribeBetaConfig } from "../firebase/beta";

export default function BetaReleases({ user, updates = [], setPage }) {
  const [betaConfig, setBetaConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeBetaConfig(
      (cfg) => {
        setBetaConfig(cfg);
        setLoading(false);
      },
      () => {
        setBetaConfig(null);
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  const firstName =
    user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Developer";

  return (
    <div className="dashboard-view">
      {/* HERO */}
      <div className="dashboard-hero">
        <div>
          <div className="dashboard-hero-eyebrow">
            <Sparkles size={12} />
            <span>Beta Developer Portal</span>
          </div>
          <h1>Welcome, {firstName}</h1>
          <p>
            Download the latest Moco Player beta builds and report bugs directly to the team.
          </p>
        </div>

        <div className="dashboard-hero-actions">
          <button
            type="button"
            className="hero-action-btn solid"
            onClick={() => setPage?.("bug-reports")}
          >
            <Bug size={16} />
            <span>Report a Bug</span>
          </button>
          <button
            type="button"
            className="hero-action-btn ghost"
            onClick={() => setPage?.("home")}
          >
            <ExternalLink size={15} />
            <span>View Live Site</span>
          </button>
        </div>
      </div>

      {/* CURRENT BETA RELEASE */}
      <div className="dashboard-panel">
        <div className="section-title">
          <div>
            <h2>Current Beta Release</h2>
            <p>Exclusive early-access build available for approved beta developers.</p>
          </div>
          <span
            className={`status ${
              betaConfig?.enabled === false ? "off" : "on"
            }`}
          >
            {betaConfig?.enabled === false ? "Paused" : "Active Beta"}
          </span>
        </div>

        {loading ? (
          <div className="empty-state">Loading beta release details...</div>
        ) : betaConfig?.enabled === false ? (
          <div className="empty-state">
            The beta channel is currently paused. Check back soon for the next test build.
          </div>
        ) : betaConfig?.apkUrl ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              padding: "18px",
              borderRadius: "16px",
              background: "rgba(99, 102, 241, 0.06)",
              border: "1px solid rgba(99, 102, 241, 0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div className="release-feed-icon">
                  <FlaskConical size={20} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <strong style={{ fontSize: "17px" }}>
                      {betaConfig.title || "Moco Player Beta"}
                    </strong>
                    {betaConfig.version && (
                      <span className="version-pill">v{betaConfig.version}</span>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "14px",
                      flexWrap: "wrap",
                      marginTop: "6px",
                      fontSize: "13px",
                      opacity: 0.8,
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                      <Calendar size={14} />
                      {betaConfig.releaseDate || "Latest"}
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                      <HardDrive size={14} />
                      {betaConfig.fileSize || "APK"}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={betaConfig.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-action-btn solid"
                style={{ textDecoration: "none" }}
              >
                <Download size={16} />
                <span>
                  Download Beta APK{betaConfig.version ? ` (v${betaConfig.version})` : ""}
                </span>
              </a>
            </div>

            {betaConfig.notes && (
              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: "12px",
                  background: "rgba(15, 23, 42, 0.04)",
                  fontSize: "13.5px",
                  lineHeight: 1.6,
                  whiteSpace: "pre-line",
                }}
              >
                <strong style={{ display: "block", marginBottom: "4px" }}>
                  Beta Testing Notes
                </strong>
                {betaConfig.notes}
              </div>
            )}
          </div>
        ) : (
          <div className="empty-state">
            Your beta access is active. No beta APK link has been published yet.
          </div>
        )}
      </div>

      {/* RECENT PUBLIC RELEASES FOR REFERENCE */}
      <div className="dashboard-panel" style={{ marginTop: "20px" }}>
        <div className="section-title">
          <div>
            <h2>Recent Public Releases</h2>
            <p>Latest stable versions for comparison while testing beta builds.</p>
          </div>
        </div>

        <div className="release-feed">
          {updates.slice(0, 5).map((update) => (
            <div className="release-feed-item" key={update.id}>
              <div className="release-feed-left">
                <div className="release-feed-icon">
                  <Package size={18} />
                </div>
                <div className="release-feed-info">
                  <div className="release-feed-title">
                    <strong>{update.title || "Moco Player"}</strong>
                    {update.version && (
                      <span className="version-pill">v{update.version}</span>
                    )}
                  </div>
                  <span className="release-feed-meta">
                    {update.releaseDate || "No date"} · {update.fileSize || "Unknown size"}
                  </span>
                </div>
              </div>
              {update.downloadUrl && (
                <a
                  href={update.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-link-btn"
                  style={{ textDecoration: "none" }}
                >
                  <Download size={14} />
                  <span>APK</span>
                </a>
              )}
            </div>
          ))}

          {updates.length === 0 && (
            <div className="empty-state">No public releases listed yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
