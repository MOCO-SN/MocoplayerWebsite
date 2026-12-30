import React from "react";
import {
  Bug,
  Image,
  CheckCircle2,
  RefreshCw,
  Tag,
  ArrowRight,
  ExternalLink,
  Settings,
  Plus,
  Package,
  Sparkles,
} from "lucide-react";

export default function Dashboard({
  sliders = [],
  updates = [],
  user,
  setPage,
}) {
  const activeSlidersList = sliders.filter((s) => s.active);
  const activeSliders = activeSlidersList.length;
  const totalUpdates = updates.length;
  const activeUpdates = updates.filter((u) => u.active !== false).length;
  const latestRelease = updates.length > 0 ? updates[0] : null;
  const firstName =
    user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Admin";

  return (
    <div className="dashboard-view">
      {/* HERO WELCOME BANNER */}
      <div className="dashboard-hero">
        <div>
          <div className="dashboard-hero-eyebrow">
            <Sparkles size={12} />
            <span>Moco Player Manager</span>
          </div>
          <h1>Welcome back, {firstName}</h1>
          <p>
            Manage live Android sliders, publish app updates, and monitor remote content in real time.
          </p>
        </div>

        <div className="dashboard-hero-actions">
          <button
            type="button"
            className="hero-action-btn solid"
            onClick={() => setPage?.("sliders")}
          >
            <Plus size={16} />
            <span>Manage Sliders</span>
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

      {/* KPI STATS GRID */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon-wrap">
              <Image size={19} />
            </div>
            <span className="stat-badge">Banners</span>
          </div>
          <span className="stat-label">Total Sliders</span>
          <strong>{sliders.length}</strong>
          <div className="stat-sub">
            {activeSliders} active · {Math.max(0, sliders.length - activeSliders)} hidden
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon-wrap green">
              <CheckCircle2 size={19} />
            </div>
            <span className="stat-badge live">Live</span>
          </div>
          <span className="stat-label">Active Sliders</span>
          <strong>{activeSliders}</strong>
          <div className="stat-sub">
            Visible on app &amp; home carousel
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon-wrap indigo">
              <RefreshCw size={19} />
            </div>
            <span className="stat-badge">Releases</span>
          </div>
          <span className="stat-label">App Updates</span>
          <strong>{totalUpdates}</strong>
          <div className="stat-sub">
            {activeUpdates} active release{activeUpdates === 1 ? "" : "s"}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon-wrap amber">
              <Tag size={19} />
            </div>
            <span className="stat-badge">Latest</span>
          </div>
          <span className="stat-label">Current Version</span>
          <strong>{latestRelease ? `v${latestRelease.version}` : "—"}</strong>
          <div className="stat-sub">
            {latestRelease?.releaseDate || "No release published yet"}
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions-grid">
        <button
          type="button"
          className="quick-action-card"
          onClick={() => setPage?.("sliders")}
        >
          <div className="quick-action-icon">
            <Image size={19} />
          </div>
          <div>
            <strong>Sliders</strong>
            <span>Add, reorder, or toggle banners</span>
          </div>
          <ArrowRight size={16} className="quick-action-arrow" />
        </button>

        <button
          type="button"
          className="quick-action-card"
          onClick={() => setPage?.("updates")}
        >
          <div className="quick-action-icon">
            <RefreshCw size={19} />
          </div>
          <div>
            <strong>Updates</strong>
            <span>Publish APKs and patch notes</span>
          </div>
          <ArrowRight size={16} className="quick-action-arrow" />
        </button>

        <button
          type="button"
          className="quick-action-card"
          onClick={() => setPage?.("bug-reports")}
        >
          <div className="quick-action-icon">
            <Bug size={19} />
          </div>
          <div>
            <strong>Bug Reports</strong>
            <span>Review &amp; resolve tester bugs</span>
          </div>
          <ArrowRight size={16} className="quick-action-arrow" />
        </button>

        <button
          type="button"
          className="quick-action-card"
          onClick={() => setPage?.("settings")}
        >
          <div className="quick-action-icon">
            <Settings size={19} />
          </div>
          <div>
            <strong>Settings</strong>
            <span>Verify admin role &amp; UID</span>
          </div>
          <ArrowRight size={16} className="quick-action-arrow" />
        </button>
      </div>

      {/* MAIN TWO-COLUMN CONTENT */}
      <div className="dashboard-grid-two-col">
        {/* LIVE SLIDER PREVIEW */}
        <div className="dashboard-panel">
          <div className="section-title">
            <div>
              <h2>Live Slider Preview</h2>
              <p>Banners currently active on the website and Android app.</p>
            </div>
            <button
              type="button"
              className="panel-link-btn"
              onClick={() => setPage?.("sliders")}
            >
              <span>Manage</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="preview-grid">
            {activeSlidersList.slice(0, 4).map((slider) => (
              <div className="preview-item" key={slider.id}>
                <div className="preview-item-media">
                  <img src={slider.imageUrl} alt={slider.title || "Slider banner"} />
                  <span className="preview-pos-badge">Position {slider.position}</span>
                </div>
                <div className="preview-item-body">
                  <div style={{ minWidth: 0 }}>
                    <strong>{slider.title || "Untitled banner"}</strong>
                    <span className="preview-desc">
                      {slider.description || "Active remote slider"}
                    </span>
                  </div>
                  <span className="status on">Active</span>
                </div>
              </div>
            ))}

            {!activeSliders && (
              <div className="empty-state">
                No active sliders right now. Open Sliders to publish your first banner.
              </div>
            )}
          </div>
        </div>

        {/* RECENT RELEASES */}
        <div className="dashboard-panel">
          <div className="section-title">
            <div>
              <h2>Recent Releases</h2>
              <p>Latest app versions registered in Firebase Realtime Database.</p>
            </div>
            <button
              type="button"
              className="panel-link-btn"
              onClick={() => setPage?.("updates")}
            >
              <span>Manage</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="release-feed">
            {updates.slice(0, 6).map((update) => (
              <div className="release-feed-item" key={update.id}>
                <div className="release-feed-left">
                  <div className="release-feed-icon">
                    <Package size={18} />
                  </div>
                  <div className="release-feed-info">
                    <div className="release-feed-title">
                      <strong>{update.title || "Moco Player"}</strong>
                      <span className="version-pill">v{update.version}</span>
                    </div>
                    <span className="release-feed-meta">
                      {update.releaseDate || "No date"} · {update.fileSize || "Unknown size"}
                    </span>
                  </div>
                </div>
                <span className={update.active !== false ? "status on" : "status off"}>
                  {update.active !== false ? "Active" : "Disabled"}
                </span>
              </div>
            ))}

            {totalUpdates === 0 && (
              <div className="empty-state">
                No updates found yet. Open Updates to register a new release.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
