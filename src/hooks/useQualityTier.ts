"use client";

import { useSyncExternalStore } from "react";

export type QualityTier = "high" | "medium" | "fallback";

interface NetworkInformationLike extends EventTarget {
  readonly saveData?: boolean;
  readonly effectiveType?: "slow-2g" | "2g" | "3g" | "4g" | string;
  readonly downlink?: number;
}

interface NavigatorWithDeviceHints extends Navigator {
  readonly deviceMemory?: number;
  readonly connection?: NetworkInformationLike;
  readonly mozConnection?: NetworkInformationLike;
  readonly webkitConnection?: NetworkInformationLike;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getNetworkConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === "undefined") {
    return undefined;
  }

  const nav = navigator as NavigatorWithDeviceHints;
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
}

export function detectQualityTier(): QualityTier {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "medium";
  }

  // Fallback is strictly reserved for explicit user accessibility or data-saver preferences.
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
    return "fallback";
  }

  const nav = navigator as NavigatorWithDeviceHints;
  const connection = getNetworkConnection();

  if (connection?.saveData === true) {
    return "fallback";
  }

  const effectiveType = connection?.effectiveType;
  if (
    effectiveType === "slow-2g" ||
    effectiveType === "2g" ||
    effectiveType === "3g"
  ) {
    return "medium";
  }

  if (
    typeof connection?.downlink === "number" &&
    connection.downlink > 0 &&
    connection.downlink < 2.5
  ) {
    return "medium";
  }

  const hardwareConcurrency = nav.hardwareConcurrency;
  if (
    typeof hardwareConcurrency === "number" &&
    hardwareConcurrency > 0 &&
    hardwareConcurrency <= 4
  ) {
    return "medium";
  }

  const deviceMemory = nav.deviceMemory;
  if (
    typeof deviceMemory === "number" &&
    deviceMemory > 0 &&
    deviceMemory <= 4
  ) {
    return "medium";
  }

  return "high";
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  const connection = getNetworkConnection();

  const handleChange = () => {
    onStoreChange();
  };

  mediaQuery.addEventListener("change", handleChange);
  connection?.addEventListener("change", handleChange);

  return () => {
    mediaQuery.removeEventListener("change", handleChange);
    connection?.removeEventListener("change", handleChange);
  };
}

function getServerSnapshot(): QualityTier {
  return "medium";
}

export function useQualityTier(): QualityTier {
  return useSyncExternalStore(subscribe, detectQualityTier, getServerSnapshot);
}
