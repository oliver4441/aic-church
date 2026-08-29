"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}


interface PWAInstallContextValue {
  deferredPrompt: BeforeInstallPromptEvent | null;
  showBanner: boolean;
  isIOS: boolean;
  setShowBanner: (show: boolean) => void;
}

const PWAInstallContext = createContext<PWAInstallContextValue | undefined>(
  undefined
);

export function PWAInstallProvider({ children }: { children: ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) &&
      !("MSStream" in window);
    setIsIOS(isIOS);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () =>
      window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  return (
    <PWAInstallContext.Provider
      value={{ deferredPrompt, showBanner, isIOS, setShowBanner }}
    >
      {children}
    </PWAInstallContext.Provider>
  );
}

const DEFAULT_CONTEXT: PWAInstallContextValue = {
  deferredPrompt: null,
  showBanner: false,
  isIOS: false,
  setShowBanner: () => {},
};

export function usePWAInstall() {
  const ctx = useContext(PWAInstallContext);
  return ctx ?? DEFAULT_CONTEXT;
}
