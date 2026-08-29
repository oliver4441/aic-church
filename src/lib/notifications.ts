"use client";

/**
 * Push notification utilities for AIC Church PWA.
 * Handles permission requests, subscription management, and local registration.
 */

const VAPID_PUBLIC_KEY =
  "JT550g2d_Eu4hkiH55RT69m5ULKHxkkzY-yhjIt2BSfAmiDT5XdBVe16xoK2f4vfnPNprJndJwK9kIcQMMyPSw";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function isPushSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export async function getNotificationPermission(): Promise<NotificationPermission> {
  if (!isPushSupported()) return "denied";
  return Notification.permission;
}

/**
 * Request notification permission from the user.
 */
export async function requestPermission(): Promise<NotificationPermission> {
  if (!isPushSupported()) return "denied";
  const result = await Notification.requestPermission();
  return result;
}

/**
 * Subscribe to push notifications.
 * Returns the subscription object or null if not available.
 */
export async function subscribeToPush(): Promise<PushSubscription | null> {
  if (!isPushSupported()) return null;

  try {
    const registration = await navigator.serviceWorker.ready;

    // Check if already subscribed
    const existing = await registration.pushManager.getSubscription();
    if (existing) return existing;

    // Subscribe with VAPID key
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY) as BufferSource,
    });

    return subscription;
  } catch {
    return null;
  }
}

/**
 * Unsubscribe from push notifications.
 */
export async function unsubscribeFromPush(): Promise<boolean> {
  if (!isPushSupported()) return false;

  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (!subscription) return true;
    return await subscription.unsubscribe();
  } catch {
    return false;
  }
}

/**
 * Get the current push subscription (if any).
 */
export async function getCurrentSubscription(): Promise<PushSubscription | null> {
  if (!isPushSupported()) return null;

  try {
    const registration = await navigator.serviceWorker.ready;
    return await registration.pushManager.getSubscription();
  } catch {
    return null;
  }
}

/**
 * Register the subscription with the server API.
 * Stores it in D1 for later push sending.
 */
export async function registerSubscription(
  subscription: PushSubscription
): Promise<boolean> {
  try {
    const res = await fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        endpoint: subscription.endpoint,
        keys: subscription.toJSON().keys,
      }),
    });
    return res.ok;
  } catch {
    // Offline — store locally so we can sync later
    return false;
  }
}

/**
 * Remove the subscription from the server.
 */
export async function unregisterSubscription(
  subscription: PushSubscription
): Promise<boolean> {
  try {
    const res = await fetch("/api/notifications", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ endpoint: subscription.endpoint }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Full subscribe flow: request permission → subscribe → register with server.
 */
export async function enablePushNotifications(): Promise<{
  success: boolean;
  subscription: PushSubscription | null;
}> {
  const permission = await requestPermission();
  if (permission !== "granted") {
    return { success: false, subscription: null };
  }

  const subscription = await subscribeToPush();
  if (!subscription) {
    return { success: false, subscription: null };
  }

  // Register with server (non-blocking)
  await registerSubscription(subscription);

  return { success: true, subscription };
}

/**
 * Full unsubscribe flow: unsubscribe → unregister from server.
 */
export async function disablePushNotifications(): Promise<boolean> {
  const subscription = await getCurrentSubscription();
  if (!subscription) return true;

  await unregisterSubscription(subscription);
  return await unsubscribeFromPush();
}
