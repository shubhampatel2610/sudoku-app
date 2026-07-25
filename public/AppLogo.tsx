'use client';

import { APP_NAME } from "@/utils/AppConstant";

export default function AppLogo({ size = 32 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => {
            const x = col * 10 + 1;
            const y = row * 10 + 1;
            const isAccent =
              (row === 1 && col === 1) ||
              (row === 0 && col === 2) ||
              (row === 2 && col === 0);
            return (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width={8}
                height={8}
                rx={1.5}
                fill={isAccent ? "#7c6af7" : "rgba(124,106,247,0.3)"}
              />
            );
          })
        )}
      </svg>
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "1.1rem",
          color: "var(--text-primary)",
          letterSpacing: "-0.02em",
        }}
      >
        {APP_NAME}
      </span>
    </div>
  );
}
