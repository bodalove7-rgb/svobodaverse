"use client";

import { useEffect } from "react";

// The component is persistent with the app shell. It uses public, deterministic
// calendar data only; there is no cross-origin journal or Guide-memory request.
export function RhythmDock() {
  useEffect(() => {
    let disposed = false;
    let owner: { dispose(): void } | undefined;
    const asset = "/rhythm-dock.js";
    import(/* @vite-ignore */ asset).then((module) => {
      const dock = module.mountRhythmDock();
      if (disposed) dock?.dispose();
      else owner = dock;
    }).catch(() => {
      // The existing Phoenix clock and ordinary app navigation remain usable.
    });
    return () => { disposed = true; owner?.dispose(); };
  }, []);
  return null;
}
