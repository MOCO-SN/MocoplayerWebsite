import {
  onValue,
  ref,
  remove,
  set,
  update,
} from "firebase/database";
import { db } from "./firebase";

const betaConfigRef = ref(db, "betaProgram/config");
const betaTestersRef = ref(db, "betaTesters");

export function subscribeMyBetaStatus(uid, callback, onError) {
  if (!uid) {
    callback(null);
    return () => {};
  }
  const myRef = ref(db, `betaTesters/${uid}`);
  return onValue(
    myRef,
    (snapshot) => {
      callback(snapshot.val() || null);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function applyForBetaProgram(user, deviceInfo = "") {
  if (!user?.uid) {
    throw new Error("Please sign in with Google first.");
  }

  const myRef = ref(db, `betaTesters/${user.uid}`);
  const payload = {
    uid: user.uid,
    email: user.email || "",
    displayName: user.displayName || user.email?.split("@")[0] || "Beta Tester",
    photoURL: user.photoURL || "",
    deviceInfo: String(deviceInfo || "").trim(),
    status: "pending",
    requestedAt: Date.now(),
    updatedAt: Date.now(),
  };

  await set(myRef, payload);
  return payload;
}

export function subscribeBetaConfig(callback, onError) {
  return onValue(
    betaConfigRef,
    (snapshot) => {
      callback(snapshot.val() || null);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function saveBetaConfig(data) {
  const payload = {
    enabled: data.enabled ?? true,
    title: String(data.title || "Moco Player Beta").trim(),
    version: String(data.version || "").trim(),
    fileSize: String(data.fileSize || "").trim(),
    releaseDate: String(data.releaseDate || "").trim(),
    apkUrl: String(data.apkUrl || "").trim(),
    notes: String(data.notes || "").trim(),
    updatedAt: Date.now(),
  };
  await set(betaConfigRef, payload);
  return payload;
}

export function subscribeAllBetaTesters(callback, onError) {
  return onValue(
    betaTestersRef,
    (snapshot) => {
      const val = snapshot.val() || {};
      const list = Object.entries(val)
        .map(([uid, item]) => ({
          uid,
          ...(item || {}),
        }))
        .sort((a, b) => (b.requestedAt || 0) - (a.requestedAt || 0));
      callback(list);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function updateBetaTesterStatus(uid, status, reviewedBy = "") {
  if (!uid) throw new Error("Tester UID is required.");
  const targetRef = ref(db, `betaTesters/${uid}`);
  await update(targetRef, {
    status,
    reviewedBy,
    reviewedAt: Date.now(),
    updatedAt: Date.now(),
  });
}

export async function removeBetaTester(uid) {
  if (!uid) throw new Error("Tester UID is required.");
  await remove(ref(db, `betaTesters/${uid}`));
}
