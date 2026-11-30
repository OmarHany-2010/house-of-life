import { useEffect } from "react";
import { STORAGE_KEY, snapshotDesk, useDesk, type SavedDesk } from "@/lib/desk";

export function DeskBridge() {
  const hydrate = useDesk((state) => state.hydrate);
  const hydrated = useDesk((state) => state.hydrated);
  const questionClockRunning = useDesk((state) => Boolean(state.activeQuestion?.startedAt));

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      hydrate(raw ? (JSON.parse(raw) as SavedDesk) : null);
    } catch {
      hydrate(null);
    }
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    const save = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshotDesk(useDesk.getState())));
    };
    save();
    return useDesk.subscribe(save);
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated || !questionClockRunning) return;
    const save = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshotDesk(useDesk.getState())));
    };
    const interval = window.setInterval(save, 1000);
    window.addEventListener("pagehide", save);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("pagehide", save);
    };
  }, [hydrated, questionClockRunning]);

  return null;
}
