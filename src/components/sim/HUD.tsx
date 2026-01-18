"use client";

import { Leva } from "leva";

export default function HUD() {
    return (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <div style={{ position: "absolute", left: 14, top: 14, pointerEvents: "auto" }}>
                <Leva collapsed={false} oneLineLabels />
            </div>

            <div
                style={{
                    position: "absolute",
                    right: 14,
                    top: 14,
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "rgba(10, 12, 18, 0.55)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    backdropFilter: "blur(10px)",
                    color: "rgba(255,255,255,0.86)",
                    fontSize: 13,
                    pointerEvents: "none",
                }}
            >
                <div style={{ fontWeight: 650, marginBottom: 4 }}>Lunar Illumination (v1)</div>
                <div style={{ opacity: 0.78 }}>Drag to orbit • Scroll to zoom</div>
            </div>
        </div>
    );
}
