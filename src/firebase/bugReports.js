import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "./firebase";

const bugReportsRef = ref(db, "bugReports");

export function subscribeBugReports(callback, onError) {
  return onValue(
    bugReportsRef,
    (snapshot) => {
      const val = snapshot.val() || {};
      const list = Object.entries(val)
        .map(([id, item]) => ({
          id,
          ...(item || {}),
        }))
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      callback(list);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function createBugReport(data) {
  const title = String(data.title || "").trim().slice(0, 150);
  const type = String(data.type || "bug").trim() || "bug";
  const severity = ["low", "medium", "high", "critical"].includes(data.severity)
    ? data.severity
    : "medium";
  const description = String(data.description || "").trim();

  if (!title) {
    throw new Error("Bug title is required.");
  }
  if (!description) {
    throw new Error("Bug description is required.");
  }

  const newRef = push(bugReportsRef);
  const payload = {
    title,
    type,
    severity,
    appRef: String(data.appRef || "Moco Player Beta").trim(),
    environment: String(data.environment || "").trim(),
    description,
    reporter: String(data.reporter || "Beta Developer").trim(),
    pageUrl:
      typeof window !== "undefined" ? window.location.href : "",
    userAgent:
      typeof navigator !== "undefined" ? navigator.userAgent : "",
    status: "open",
    createdAt: Date.now(),
  };

  await set(newRef, payload);
  return { id: newRef.key, ...payload };
}

export async function updateBugReportStatus(id, status) {
  if (!id) throw new Error("Bug report ID is required.");
  const nextStatus = status === "closed" ? "closed" : "open";
  const targetRef = ref(db, `bugReports/${id}`);
  await update(targetRef, {
    status: nextStatus,
    closedAt: nextStatus === "closed" ? Date.now() : null,
  });
}

export async function deleteBugReport(id) {
  if (!id) throw new Error("Bug report ID is required.");
  await remove(ref(db, `bugReports/${id}`));
}
