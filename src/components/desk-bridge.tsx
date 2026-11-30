import { useEffect } from "react";
import { STORAGE_KEY, snapshotDesk, useDesk, type SavedDesk } from "@/lib/desk";

export function DeskBridge() {
  const hydrate = useDesk((state) => state.hydrate);
  const hydrated = useDesk((state) => state.hydrated);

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

  return null;
}
