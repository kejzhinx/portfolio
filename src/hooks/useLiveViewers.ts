import { useState, useEffect } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

const SESSION_STORAGE_KEY = 'kejzhin_live_session_id';
// Sessions active within the past 45 seconds are considered currently viewing
const ACTIVE_WINDOW_MS = 45 * 1000;
// Send heartbeat every 15 seconds to keep session alive
const HEARTBEAT_INTERVAL_MS = 15 * 1000;

function generateSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_\-]+$/.test(existing)) {
      return existing;
    }
  } catch {
    // ignore
  }

  const newId = `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, newId);
  } catch {
    // ignore
  }
  return newId;
}

export function useLiveViewers() {
  const [liveCount, setLiveCount] = useState<number>(1);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const sessionId = generateSessionId();
    const sessionDocRef = doc(db, 'live_visitors', sessionId);

    let isSubscribed = true;

    // Send heartbeat to register/refresh current visitor session
    const sendHeartbeat = async (isInitial = false) => {
      try {
        const payload: Record<string, unknown> = {
          sessionId,
          lastSeen: serverTimestamp(),
        };
        if (isInitial) {
          payload.joinedAt = serverTimestamp();
        }
        await setDoc(sessionDocRef, payload, { merge: true });
        if (isSubscribed) setIsConnected(true);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `live_visitors/${sessionId}`);
      }
    };

    // Remove presence session immediately on clean leave/unload
    const removeSession = async () => {
      try {
        await deleteDoc(sessionDocRef);
      } catch {
        // ignore on exit
      }
    };

    // Initial heartbeat
    sendHeartbeat(true);

    // Periodic heartbeat interval
    const heartbeatTimer = setInterval(() => {
      sendHeartbeat(false);
    }, HEARTBEAT_INTERVAL_MS);

    // Listen to all active visitor records in real time
    const collectionRef = collection(db, 'live_visitors');
    const unsubscribeSnapshot = onSnapshot(
      collectionRef,
      (snapshot) => {
        const now = Date.now();
        let activeNow = 0;

        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          // Evaluate lastSeen timestamp from Firestore
          const lastSeenDate = data.lastSeen?.toDate ? data.lastSeen.toDate() : null;
          if (lastSeenDate) {
            const ageMs = now - lastSeenDate.getTime();
            if (ageMs <= ACTIVE_WINDOW_MS) {
              activeNow += 1;
            }
          } else {
            // New write pending serverTimestamp resolution on client
            activeNow += 1;
          }
        });

        // Ensure at least 1 viewer (this user who is currently viewing the page)
        if (isSubscribed) {
          setLiveCount(Math.max(1, activeNow));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'live_visitors');
      }
    );

    // Visibility change handling: update heartbeat when tab comes back to focus
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        sendHeartbeat(false);
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', removeSession);
    window.addEventListener('pagehide', removeSession);

    return () => {
      isSubscribed = false;
      clearInterval(heartbeatTimer);
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', removeSession);
      window.removeEventListener('pagehide', removeSession);
      unsubscribeSnapshot();
      removeSession();
    };
  }, []);

  return { liveCount, isConnected };
}
