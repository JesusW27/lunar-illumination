"use client";

import type { Site } from "@/lib/types/site";

const PRESETS: Site[] = [
    { label: "Nearside center (0°, 0°)", latDeg: 0, lonDeg: 0 },
    { label: "Farside center (0°, 180°)", latDeg: 0, lonDeg: 180 },
    { label: "North Pole (90°, 0°)", latDeg: 90, lonDeg: 0 },
    { label: "South Pole (-90°, 0°)", latDeg: -90, lonDeg: 0 },
    { label: "Shackleton crater (~SP)", latDeg: -89.9, lonDeg: 0 },
    { label: "Tycho crater", latDeg: -43.31, lonDeg: -11.36 },
    { label: "Copernicus crater", latDeg: 9.62, lonDeg: -20.08 },
    { label: "Mare Tranquillitatis", latDeg: 8.5, lonDeg: 31.4 },
];

type Props = {
    siteA?: Site; // defensive
    utc?: Date;
    setUtc?: (d: Date) => void;
    setSiteA?: (s: Site) => void;
};

function pad2(n: number) {
    return String(n).padStart(2, "0");
}

function toDatetimeLocalValue(d: Date) {
    const y = d.getUTCFullYear();
    const m = pad2(d.getUTCMonth() + 1);
    const day = pad2(d.getUTCDate());
    const hh = pad2(d.getUTCHours());
    const mm = pad2(d.getUTCMinutes());
    return `${y}-${m}-${day}T${hh}:${mm}`;
}

function parseDatetimeLocalAsUTC(v: string) {
    const [datePart, timePart] = v.split("T");
    const [y, m, d] = datePart.split("-").map(Number);
    const [hh, mm] = timePart.split(":").map(Number);
    return new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
}

export default function HUDSite(props: Props) {
    // Hard defaults so HUD never crashes even if caller passes nothing
    const siteA: Site = props.siteA ?? { latDeg: 0, lonDeg: 0, label: "Custom location" };
    const utc = props.utc ?? new Date();

    const setUtc = props.setUtc ?? (() => { });
    const setSiteA = props.setSiteA ?? (() => { });

    return (
        <div
            style={{
                position: "absolute",
                left: 14,
                bottom: 14,
                width: 340,
                zIndex: 50,
                pointerEvents: "auto",
                background: "rgba(10,10,12,0.55)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 12,
                color: "rgba(255,255,255,0.92)",
                fontFamily:
                    'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji"',
                backdropFilter: "blur(8px)",
            }}
        >
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Selected site</div>

            <div style={{ display: "grid", gap: 6, marginBottom: 10 }}>
                <div style={{ opacity: 0.85, fontSize: 12 }}>Site A</div>
                <div style={{ fontSize: 13, lineHeight: 1.25 }}>
                    <div style={{ fontWeight: 650 }}>{siteA.label ?? "Custom location"}</div>
                    <div style={{ opacity: 0.9 }}>
                        lat {siteA.latDeg.toFixed(4)}°, lon {siteA.lonDeg.toFixed(4)}°
                    </div>
                </div>
            </div>

            <div style={{ height: 1, background: "rgba(255,255,255,0.10)", margin: "10px 0" }} />

            <div style={{ display: "grid", gap: 8 }}>
                <div style={{ fontWeight: 650, fontSize: 13 }}>Presets</div>

                <select
                    defaultValue=""
                    onChange={(e) => {
                        const idx = Number(e.target.value);
                        if (Number.isFinite(idx) && PRESETS[idx]) setSiteA(PRESETS[idx]);
                        e.currentTarget.value = "";
                    }}
                    style={{
                        width: "100%",
                        background: "rgba(255,255,255,0.08)",
                        color: "rgba(255,255,255,0.92)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 10,
                        padding: "8px 10px",
                    }}
                >
                    <option value="" disabled>
                        Choose a location (sets Site A)…
                    </option>
                    {PRESETS.map((p, i) => (
                        <option key={p.label ?? i} value={i}>
                            {p.label}
                        </option>
                    ))}
                </select>

                <div style={{ display: "flex", gap: 8 }}>
                    <button
                        onClick={() => setUtc(new Date())}
                        style={{
                            flex: 1,
                            background: "rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.92)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 10,
                            padding: "8px 10px",
                            cursor: "pointer",
                        }}
                    >
                        Now (UTC)
                    </button>
                </div>

                <div style={{ display: "grid", gap: 6 }}>
                    <div style={{ fontWeight: 650, fontSize: 13 }}>UTC time</div>
                    <input
                        type="datetime-local"
                        value={toDatetimeLocalValue(utc)}
                        onChange={(e) => setUtc(parseDatetimeLocalAsUTC(e.target.value))}
                        style={{
                            width: "100%",
                            background: "rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.92)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 10,
                            padding: "8px 10px",
                        }}
                    />
                    <div style={{ fontSize: 12, opacity: 0.75 }}>
                        This drives sun direction + lunar rotation (simple model).
                    </div>
                </div>
            </div>
        </div>
    );
}
