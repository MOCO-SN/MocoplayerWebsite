import React, { useEffect, useState } from "react";
import { AlertTriangle, Bug, CheckCircle2, Send, Trash2 } from "lucide-react";
import { subscribeBetaConfig } from "../firebase/beta";
import {
  createBugReport,
  deleteBugReport,
  subscribeBugReports,
  updateBugReportStatus,
} from "../firebase/bugReports";

export default function BugReports({ user, isAdmin = false }) {
  const [reports, setReports] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [title, setTitle] = useState("");
  const [type, setType] = useState("bug");
  const [severity, setSeverity] = useState("medium");
  const [appRef, setAppRef] = useState("Moco Player Beta");
  const [environment, setEnvironment] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [feedback, setFeedback] = useState({ kind: "", text: "" });

  useEffect(() => {
    const unsubReports = subscribeBugReports(
      setReports,
      (err) => console.error("Failed to load bug reports:", err)
    );
    const unsubBeta = subscribeBetaConfig(
      (cfg) => {
        if (cfg?.version) {
          setAppRef(`Moco Player Beta v${cfg.version}`);
        }
      },
      () => {}
    );
    return () => {
      unsubReports();
      unsubBeta();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ kind: "", text: "" });
    try {
      setSubmitting(true);
      await createBugReport({
        title,
        type,
        severity,
        appRef,
        environment,
        description,
        reporter: user?.displayName || user?.email || "Beta Developer",
      });
      setTitle("");
      setDescription("");
      setFeedback({
        kind: "success",
        text: "Bug report submitted! Thank you for helping improve Moco Player.",
      });
    } catch (err) {
      setFeedback({
        kind: "error",
        text: err?.message || "Failed to submit bug report.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (report) => {
    if (!isAdmin || !report?.id) return;
    try {
      setBusyId(report.id);
      const nextStatus = report.status === "closed" ? "open" : "closed";
      await updateBugReportStatus(report.id, nextStatus);
    } catch (err) {
      setFeedback({
        kind: "error",
        text: err?.message || "Failed to update bug report status.",
      });
    } finally {
      setBusyId("");
    }
  };

  const handleDelete = async (report) => {
    if (!isAdmin || !report?.id) return;
    try {
      setBusyId(report.id);
      await deleteBugReport(report.id);
    } catch (err) {
      setFeedback({
        kind: "error",
        text: err?.message || "Failed to delete bug report.",
      });
    } finally {
      setBusyId("");
    }
  };

  const openCount = reports.filter((r) => r.status !== "closed").length;
  const closedCount = reports.filter((r) => r.status === "closed").length;
  const filteredReports = reports.filter((r) => {
    if (statusFilter === "open") return r.status !== "closed";
    if (statusFilter === "closed") return r.status === "closed";
    return true;
  });

  return (
    <div className="dashboard-view">
      <div className={isAdmin ? undefined : "dashboard-grid-two-col"}>
        {/* SUBMIT BUG REPORT (Beta Developers only) */}
        {!isAdmin && (
        <div className="dashboard-panel">
          <div className="section-title">
            <div>
              <h2>Report a Bug</h2>
              <p>Submit crashes, UI glitches, or playback issues found in beta builds.</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                Title *
              </label>
              <input
                type="text"
                required
                maxLength={150}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Short summary of the issue"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(148, 163, 184, 0.35)",
                  fontSize: "14px",
                }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid rgba(148, 163, 184, 0.35)",
                    fontSize: "14px",
                  }}
                >
                  <option value="bug">Bug</option>
                  <option value="crash">Crash</option>
                  <option value="ui">UI / Layout</option>
                  <option value="performance">Performance</option>
                  <option value="feature">Suggestion</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                  Severity
                </label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid rgba(148, 163, 184, 0.35)",
                    fontSize: "14px",
                  }}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                  Build / Version
                </label>
                <input
                  type="text"
                  value={appRef}
                  onChange={(e) => setAppRef(e.target.value)}
                  placeholder="Moco Player Beta v..."
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid rgba(148, 163, 184, 0.35)",
                    fontSize: "14px",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                  Device &amp; Android OS
                </label>
                <input
                  type="text"
                  value={environment}
                  onChange={(e) => setEnvironment(e.target.value)}
                  placeholder="e.g. Pixel 7, Android 14"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid rgba(148, 163, 184, 0.35)",
                    fontSize: "14px",
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                Steps to Reproduce &amp; Details *
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened, what you expected, and how to reproduce it..."
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(148, 163, 184, 0.35)",
                  fontSize: "14px",
                  resize: "vertical",
                }}
              />
            </div>

            {feedback.text && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  fontSize: "13.5px",
                  background:
                    feedback.kind === "success"
                      ? "rgba(16, 185, 129, 0.12)"
                      : "rgba(239, 68, 68, 0.12)",
                  color: feedback.kind === "success" ? "#047857" : "#b91c1c",
                }}
              >
                {feedback.kind === "success" ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <AlertTriangle size={16} />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              className="hero-action-btn solid"
              disabled={submitting}
              style={{ alignSelf: "flex-start" }}
            >
              <Send size={15} />
              <span>{submitting ? "Submitting..." : "Submit Bug Report"}</span>
            </button>
          </form>
        </div>
        )}

        {/* RECENT BUG REPORTS */}
        <div className="dashboard-panel">
          <div className="section-title">
            <div>
              <h2>{isAdmin ? "Submitted Bug Reports" : "Recent Bug Reports"}</h2>
              <p>
                {openCount} open · {closedCount} closed · {reports.length} total
              </p>
            </div>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {[
                { id: "all", label: "All" },
                { id: "open", label: "Open" },
                { id: "closed", label: "Closed" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className="panel-link-btn"
                  style={{
                    opacity: statusFilter === tab.id ? 1 : 0.65,
                    fontWeight: statusFilter === tab.id ? 700 : 500,
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="release-feed">
            {filteredReports.slice(0, isAdmin ? 50 : 10).map((report) => (
              <div
                className="release-feed-item"
                key={report.id}
                style={{ alignItems: "flex-start", flexWrap: "wrap", gap: "10px" }}
              >
                <div className="release-feed-left" style={{ alignItems: "flex-start", flex: "1 1 240px" }}>
                  <div className="release-feed-icon">
                    <Bug size={18} />
                  </div>
                  <div className="release-feed-info">
                    <div className="release-feed-title" style={{ flexWrap: "wrap" }}>
                      <strong>{report.title}</strong>
                      <span className="version-pill">{report.severity || "medium"}</span>
                      {report.type && (
                        <span className="version-pill">{report.type}</span>
                      )}
                    </div>
                    <span className="release-feed-meta">
                      {report.appRef || "Moco Player"}
                      {report.environment ? ` · ${report.environment}` : ""}
                      {` · ${report.reporter || "Tester"}`}
                      {report.createdAt
                        ? ` · ${new Date(report.createdAt).toLocaleDateString()}`
                        : ""}
                    </span>
                    {report.description && (
                      <p
                        style={{
                          margin: "4px 0 0",
                          fontSize: "13px",
                          opacity: 0.85,
                          lineHeight: 1.45,
                          whiteSpace: "pre-line",
                        }}
                      >
                        {report.description}
                      </p>
                    )}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                  <span className={`status ${report.status === "closed" ? "off" : "on"}`}>
                    {report.status === "closed" ? "Closed" : "Open"}
                  </span>
                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        className="panel-link-btn"
                        disabled={busyId === report.id}
                        onClick={() => handleToggleStatus(report)}
                      >
                        {report.status === "closed" ? "Reopen" : "Close"}
                      </button>
                      <button
                        type="button"
                        className="panel-link-btn"
                        disabled={busyId === report.id}
                        onClick={() => handleDelete(report)}
                        title="Delete bug report"
                        style={{ color: "#ef4444" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}

            {filteredReports.length === 0 && (
              <div className="empty-state">
                No bug reports found for this filter.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
