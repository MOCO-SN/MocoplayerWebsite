import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FlaskConical,
  Save,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";
import {
  removeBetaTester,
  saveBetaConfig,
  subscribeAllBetaTesters,
  subscribeBetaConfig,
  updateBetaTesterStatus,
} from "../firebase/beta";

const emptyConfig = {
  enabled: true,
  title: "Moco Player Beta",
  version: "",
  fileSize: "",
  releaseDate: "",
  apkUrl: "",
  notes: "",
};

export default function BetaTesters({ user }) {
  const [config, setConfig] = useState(emptyConfig);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configMsg, setConfigMsg] = useState("");
  const [testers, setTesters] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [busyUid, setBusyUid] = useState("");

  useEffect(() => {
    const unsubConfig = subscribeBetaConfig(
      (data) => {
        if (data) {
          setConfig({
            enabled: data.enabled ?? true,
            title: data.title || "Moco Player Beta",
            version: data.version || "",
            fileSize: data.fileSize || "",
            releaseDate: data.releaseDate || "",
            apkUrl: data.apkUrl || "",
            notes: data.notes || "",
          });
        }
      },
      (err) => console.error("Beta config subscription failed:", err)
    );

    const unsubTesters = subscribeAllBetaTesters(
      (list) => setTesters(list),
      (err) => console.error("Beta testers subscription failed:", err)
    );

    return () => {
      unsubConfig();
      unsubTesters();
    };
  }, []);

  const counts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    for (const t of testers) {
      if (t.status === "approved") approved++;
      else if (t.status === "rejected") rejected++;
      else pending++;
    }
    return { all: testers.length, pending, approved, rejected };
  }, [testers]);

  const filteredTesters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return testers.filter((t) => {
      const status = t.status || "pending";
      if (filter !== "all" && status !== filter) return false;
      if (!q) return true;
      return (
        (t.displayName || "").toLowerCase().includes(q) ||
        (t.email || "").toLowerCase().includes(q) ||
        (t.deviceInfo || "").toLowerCase().includes(q)
      );
    });
  }, [testers, filter, search]);

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    setConfigMsg("");
    try {
      setSavingConfig(true);
      await saveBetaConfig(config);
      setConfigMsg("Beta release configuration saved.");
    } catch (err) {
      console.error("Failed to save beta config:", err);
      setConfigMsg(err?.message || "Failed to save beta configuration.");
    } finally {
      setSavingConfig(false);
    }
  };

  const handleStatusChange = async (uid, nextStatus) => {
    try {
      setBusyUid(uid);
      await updateBetaTesterStatus(uid, nextStatus, user?.email || "");
    } catch (err) {
      console.error("Failed to update beta tester status:", err);
      alert(err?.message || "Unable to update tester status.");
    } finally {
      setBusyUid("");
    }
  };

  const handleRemove = async (uid) => {
    if (!window.confirm("Remove this beta tester request?")) return;
    try {
      setBusyUid(uid);
      await removeBetaTester(uid);
    } catch (err) {
      console.error("Failed to remove beta tester:", err);
      alert(err?.message || "Unable to remove tester.");
    } finally {
      setBusyUid("");
    }
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">BETA PROGRAM</span>
          <h1>Beta Testers &amp; Build Access</h1>
          <p>
            Publish the private Beta APK link (readable only by approved testers) and approve signed-up accounts.
          </p>
        </div>
      </div>

      {/* BETA BUILD CONFIG */}
      <form className="settings-card beta-config-card" onSubmit={handleSaveConfig}>
        <div className="beta-config-head">
          <h2>
            <FlaskConical size={20} style={{ verticalAlign: "middle", marginRight: "8px", color: "var(--color-primary)" }} />
            Private Beta Release Link
          </h2>
          <label className="beta-toggle-label">
            <input
              type="checkbox"
              checked={Boolean(config.enabled)}
              onChange={(e) => setConfig((prev) => ({ ...prev, enabled: e.target.checked }))}
            />
            <span>Beta Program Open</span>
          </label>
        </div>

        <div className="form-grid beta-form-grid">
          <div className="field">
            <label htmlFor="betaTitle">Beta Build Title</label>
            <input
              id="betaTitle"
              type="text"
              placeholder="Moco Player Beta"
              value={config.title}
              onChange={(e) => setConfig((prev) => ({ ...prev, title: e.target.value }))}
            />
          </div>

          <div className="field">
            <label htmlFor="betaVersion">Beta Version</label>
            <input
              id="betaVersion"
              type="text"
              placeholder="2026.12-beta1"
              value={config.version}
              onChange={(e) => setConfig((prev) => ({ ...prev, version: e.target.value }))}
            />
          </div>

          <div className="field">
            <label htmlFor="betaSize">File Size</label>
            <input
              id="betaSize"
              type="text"
              placeholder="45 MB"
              value={config.fileSize}
              onChange={(e) => setConfig((prev) => ({ ...prev, fileSize: e.target.value }))}
            />
          </div>

          <div className="field">
            <label htmlFor="betaDate">Release Date</label>
            <input
              id="betaDate"
              type="text"
              placeholder="Dec 30, 2026"
              value={config.releaseDate}
              onChange={(e) => setConfig((prev) => ({ ...prev, releaseDate: e.target.value }))}
            />
          </div>

          <div className="field full-width">
            <label htmlFor="betaApkUrl">Private Beta APK Download URL</label>
            <input
              id="betaApkUrl"
              type="url"
              placeholder="https://..."
              value={config.apkUrl}
              onChange={(e) => setConfig((prev) => ({ ...prev, apkUrl: e.target.value }))}
            />
          </div>

          <div className="field full-width">
            <label htmlFor="betaNotes">Beta Testing Notes</label>
            <textarea
              id="betaNotes"
              rows={3}
              placeholder="What testers should check in this beta..."
              value={config.notes}
              onChange={(e) => setConfig((prev) => ({ ...prev, notes: e.target.value }))}
            />
          </div>
        </div>

        {configMsg && <p className="beta-config-msg">{configMsg}</p>}

        <div className="beta-save-row">
          <button type="submit" className="primary" disabled={savingConfig}>
            <Save size={16} />
            <span>{savingConfig ? "Saving..." : "Save Beta Config"}</span>
          </button>
        </div>
      </form>

      {/* TESTERS LIST */}
      <div className="toolbar beta-toolbar">
        <div className="beta-filter-tabs">
          {[
            { id: "all", label: `All (${counts.all})` },
            { id: "pending", label: `Pending (${counts.pending})` },
            { id: "approved", label: `Approved (${counts.approved})` },
            { id: "rejected", label: `Rejected (${counts.rejected})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`beta-filter-btn ${filter === tab.id ? "active" : ""}`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search name, email, device..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filteredTesters.length === 0 ? (
        <div className="empty-state">
          <FlaskConical size={36} />
          <h3>No beta tester entries</h3>
          <p>Signed-up users from the website Beta Tester section will appear here for approval.</p>
        </div>
      ) : (
        <div className="beta-testers-list">
          {filteredTesters.map((tester) => {
            const status = tester.status || "pending";
            const busy = busyUid === tester.uid;
            return (
              <div className="beta-tester-card" key={tester.uid}>
                <div className="beta-tester-main">
                  {tester.photoURL ? (
                    <img
                      src={tester.photoURL}
                      alt={tester.displayName || "Tester"}
                      className="beta-tester-avatar"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="beta-tester-avatar-fallback">
                      {(tester.displayName || tester.email || "B").charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="beta-tester-info">
                    <div className="beta-tester-top">
                      <strong>{tester.displayName || "Beta User"}</strong>
                      <span className={`beta-status-pill ${status}`}>
                        {status === "approved" && <CheckCircle2 size={12} />}
                        {status === "pending" && <Clock size={12} />}
                        {status === "rejected" && <XCircle size={12} />}
                        <span>{status}</span>
                      </span>
                    </div>
                    <span className="beta-tester-email">{tester.email || tester.uid}</span>
                    {tester.deviceInfo && (
                      <p className="beta-tester-device">Device: {tester.deviceInfo}</p>
                    )}
                  </div>
                </div>

                <div className="beta-tester-actions">
                  {status !== "approved" && (
                    <button
                      type="button"
                      className="primary"
                      disabled={busy}
                      onClick={() => handleStatusChange(tester.uid, "approved")}
                    >
                      <CheckCircle2 size={15} />
                      <span>Approve</span>
                    </button>
                  )}
                  {status !== "rejected" && (
                    <button
                      type="button"
                      className="secondary"
                      disabled={busy}
                      onClick={() => handleStatusChange(tester.uid, "rejected")}
                    >
                      <XCircle size={15} />
                      <span>Reject</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="icon-button danger"
                    disabled={busy}
                    title="Remove tester"
                    onClick={() => handleRemove(tester.uid)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
