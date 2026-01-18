"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useState } from "react";

import type { Site } from "@/lib/types/site";
import HUDSite from "./HUDSite";
import Scene from "./Scene";
import { greatCircleKm } from "@/lib/geo/greatCircle";

export default function SimCanvas() {
    const [siteA, setSiteA] = useState<Site>({
        latDeg: -85,
        lonDeg: 0,
        label: "South Pole (approx)",
    });

    const [siteB, setSiteB] = useState<Site | null>(null);

    const [utc, setUtc] = useState<Date>(() => new Date());

    const distanceKm = useMemo(() => {
        if (!siteB) return null;

        // ✅ IMPORTANT: your greatCircleKm expects 2 arguments (not 4 numbers)
        // Works if signature is (a: Site, b: Site) OR (a: {latDeg, lonDeg}, b: {latDeg, lonDeg})
        return greatCircleKm(
            { latDeg: siteA.latDeg, lonDeg: siteA.lonDeg },
            { latDeg: siteB.latDeg, lonDeg: siteB.lonDeg }
        );
    }, [siteA.latDeg, siteA.lonDeg, siteB?.latDeg, siteB?.lonDeg]);

    return (
        <div style={{ position: "relative", width: "100%", height: "100vh" }}>
            <HUDSite siteA={siteA} utc={utc} setUtc={setUtc} setSiteA={setSiteA} />


            <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0, 0, 3.25], fov: 35, near: 0.01, far: 200 }}
                gl={{ antialias: true, alpha: false }}
                onCreated={({ gl }) => {
                    gl.setClearColor("#05060A", 1);
                }}
            >
                <Suspense fallback={null}>
                    <OrbitControls
                        makeDefault
                        enablePan={false}
                        enableDamping
                        dampingFactor={0.08}
                        rotateSpeed={0.55}
                        zoomSpeed={0.85}
                        minDistance={1.85}
                        maxDistance={8.0}
                        target={[0, 0, 0]}
                    />

                    <Scene utc={utc} siteA={siteA} setSiteA={setSiteA} />

                </Suspense>
            </Canvas>
        </div>
    );
}
