"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_DESIGN,
  DESIGN_STORAGE_KEY,
  type DesignMode,
} from "@/config/theme";

const DESIGN_EVENT = "nova-design-change";

interface DesignContextValue {
  design: DesignMode;
  setDesign: (mode: DesignMode) => void;
  toggleDesign: () => void;
}

const DesignContext = createContext<DesignContextValue>({
  design: DEFAULT_DESIGN,
  setDesign: () => {},
  toggleDesign: () => {},
});

function readClientDesign(): DesignMode {
  if (typeof document === "undefined") {
    return DEFAULT_DESIGN;
  }
  const attr = document.documentElement.dataset.design;
  return attr === "nocturne" ? "nocturne" : "editorial";
}

function subscribeDesign(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === DESIGN_STORAGE_KEY) {
      const next: DesignMode =
        event.newValue === "nocturne" ? "nocturne" : "editorial";
      document.documentElement.dataset.design = next;
      callback();
    }
  };

  window.addEventListener(DESIGN_EVENT, callback);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(DESIGN_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

export function DesignProvider({ children }: { children: ReactNode }) {
  const design = useSyncExternalStore<DesignMode>(
    subscribeDesign,
    readClientDesign,
    () => DEFAULT_DESIGN
  );

  const setDesign = useCallback((mode: DesignMode) => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.design = mode;
    }
    try {
      window.localStorage.setItem(DESIGN_STORAGE_KEY, mode);
    } catch {
      // Ignore storage restrictions in private browsing modes
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(DESIGN_EVENT));
    }
  }, []);

  const toggleDesign = useCallback(() => {
    const current = readClientDesign();
    setDesign(current === "editorial" ? "nocturne" : "editorial");
  }, [setDesign]);

  return (
    <DesignContext.Provider value={{ design, setDesign, toggleDesign }}>
      {children}
    </DesignContext.Provider>
  );
}

export function useDesign(): DesignContextValue {
  return useContext(DesignContext);
}
