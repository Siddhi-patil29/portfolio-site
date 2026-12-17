"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";

export type ThemeMode = "pure" | "warm" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  setTheme: (mode: ThemeMode) => void;
  motionEnabled: boolean;
  setMotionEnabled: (enabled: boolean) => void;
}

const STORAGE_KEY = "portfolio-theme";
const MOTION_KEY = "portfolio-motion";
const THEME_EVENT = "portfolio-theme-change";
const MOTION_EVENT = "portfolio-motion-change";

const ThemeContext = createContext<ThemeContextValue>({
  theme: "pure",
  mounted: false,
  setTheme: () => {},
  motionEnabled: true,
  setMotionEnabled: () => {},
});

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function subscribeMotion(callback: () => void) {
  window.addEventListener(MOTION_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(MOTION_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getMotionSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(MOTION_KEY);
    if (saved === "off") return false;
    if (saved === "on") return true;
  } catch {
    // ignore storage errors
  }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "pure";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "warm" || attr === "dark" || attr === "pure") return attr;
  return document.documentElement.classList.contains("dark") ? "dark" : "pure";
}

function getServerThemeSnapshot(): ThemeMode {
  return "pure";
}

const emptySubscribe = () => () => {};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const motionEnabled = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    () => true
  );

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const setTheme = (next: ThemeMode) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", next);
    root.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const setMotionEnabled = (enabled: boolean) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(MOTION_KEY, enabled ? "on" : "off");
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  return (
    <ThemeContext.Provider
      value={{ theme, mounted, setTheme, motionEnabled, setMotionEnabled }}
    >
      <MotionConfig reducedMotion={motionEnabled ? "user" : "always"}>
        {children}
      </MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
