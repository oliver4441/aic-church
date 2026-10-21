import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/shell/AppShell";
import { PWAInstallProvider } from "@/components/pwa/PWAInstallProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { InstallBanner } from "@/components/pwa/InstallBanner";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIC Church",
  description:
    "African Inland Church companion app — sermons, prayers, community, and more.",
  applicationName: "AIC Church",
  appleWebApp: {
    capable: true,
    title: "AIC Church",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#7A2E3A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${display.variable} ${body.variable}`}
    >
      <head>
        {/* iOS PWA meta tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="AIC Church" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#7A2E3A" />
        {/* Prevent iOS auto-detect phone numbers */}
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="antialiased font-body">
        <LanguageProvider>
          <AppShell>
            <PWAInstallProvider>
              {children}
              <InstallBanner />
            </PWAInstallProvider>
          </AppShell>
        </LanguageProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch(() => {});
                });
              }
              // Register background sync when online
              window.addEventListener('online', () => {
                if ('serviceWorker' in navigator && 'SyncManager' in window) {
                  navigator.serviceWorker.ready.then((reg) => {
                    if (reg.sync) {
                      reg.sync.register('sync-mutations').catch(() => {});
                    }
                  });
                }
              });
            `,
          }}
        />
      </body>
    </html>
  );
}