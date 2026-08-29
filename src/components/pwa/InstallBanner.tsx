"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { usePWAInstall } from "./PWAInstallProvider";

export function InstallBanner({ className = "" }: { className?: string }) {
  const { deferredPrompt, setShowBanner, isIOS } = usePWAInstall();
  const [isInstalled, setIsInstalled] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    setIsInstalled(isStandalone);
  }, []);

  useEffect(() => {
    if (isInstalled) return;
    const dismissed = sessionStorage.getItem("pwa_install_dismissed");
    if (dismissed) {
      setIsDismissed(true);
    }
  }, [isInstalled]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      setShowBanner(false);
      sessionStorage.setItem("pwa_install_dismissed", "true");
    }
  };

  const handleClose = () => {
    setShowBanner(false);
    sessionStorage.setItem("pwa_install_dismissed", "true");
  };

  if (isInstalled || isDismissed) return null;

  const canInstall = deferredPrompt && !isInstalled;
  const showIOSInstructions = !deferredPrompt && !isInstalled && !isDismissed;

  if (!canInstall && !showIOSInstructions) return null;

  if (showIOSInstructions) {
    return (
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 animate-slide-up bg-surface-high shadow-elevation-2 safe-bottom ${className}`}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <Icon
            name="install_mobile"
            size="lg"
            className="text-primary shrink-0"
          />
          <p className="text-[13px] text-on-surface leading-snug flex-1">
            To install: tap Share → Add to Home Screen
          </p>
          <button
            onClick={handleClose}
            className="text-on-surface-variant hover:text-on-surface transition-token p-1"
          >
            <Icon name="close" size="sm" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 animate-slide-up bg-surface-high shadow-elevation-2 safe-bottom ${className}`}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <Icon name="download" size="lg" className="text-primary shrink-0" />
        <p className="text-[13px] text-on-surface leading-snug flex-1">
          Add AIC Church to your home screen
        </p>
        <button
          onClick={handleInstall}
          className="text-[13px] font-bold text-primary transition-token px-3 py-1.5 rounded-full bg-primary-container active:scale-95"
        >
          Install
        </button>
        <button
          onClick={handleClose}
          className="text-on-surface-variant hover:text-on-surface transition-token p-1"
        >
          <Icon name="close" size="sm" />
        </button>
      </div>
    </div>
  );
}
