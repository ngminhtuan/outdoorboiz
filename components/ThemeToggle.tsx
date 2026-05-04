"use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      className="theme-toggle"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <span className="theme-toggle-knob" />

      {/* Sun icon (light side) */}
      <svg
        width="10"
        height="10"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{
          position: "absolute",
          right: 5,
          top: "50%",
          transform: "translateY(-50%)",
          color: isDark ? "var(--text-muted)" : "var(--surface)",
          opacity: isDark ? 0.5 : 1,
          transition: "opacity 0.25s, color 0.25s",
          pointerEvents: "none",
        }}
      >
        <path d="M12 17a5 5 0 100-10 5 5 0 000 10zm0-13a1 1 0 011 1v1a1 1 0 11-2 0V5a1 1 0 011-1zm0 14a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5 12a1 1 0 010-2H4a1 1 0 010 2h1zm15 0a1 1 0 010-2h-1a1 1 0 010 2h1zM6.93 7.05a1 1 0 00-1.42-1.42l-.7.71a1 1 0 101.41 1.41l.71-.7zm12.02 9.9a1 1 0 00-1.41-1.41l-.71.7a1 1 0 001.41 1.42l.71-.71zM7.05 17.07a1 1 0 10-1.41 1.41l.7.71a1 1 0 001.42-1.42l-.71-.7zm9.9-12.02a1 1 0 101.41 1.41l.71-.7a1 1 0 10-1.42-1.42l-.7.71z" />
      </svg>

      {/* Moon icon (dark side) */}
      <svg
        width="9"
        height="9"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{
          position: "absolute",
          left: 5,
          top: "50%",
          transform: "translateY(-50%)",
          color: isDark ? "var(--surface)" : "var(--text-muted)",
          opacity: isDark ? 1 : 0.5,
          transition: "opacity 0.25s, color 0.25s",
          pointerEvents: "none",
        }}
      >
        <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
      </svg>
    </button>
  );
}
