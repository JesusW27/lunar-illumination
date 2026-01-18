"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { Site } from "@/lib/types/site";
import { latLonToXYZ, xyzToLatLon } from "@/lib/geo/latlon";
import { sunDirectionFromUTC } from "@/lib/sun/simpleMoonSun";

import SunLight from "./SunLight";
import SunViz from "./SunViz";
import GlobalMoon from "./GlobalMoon";
import SiteMarker from "./SiteMarker";

type SceneProps = {
    utc: Date;
    siteA: Site;
    setSiteA: React.Dispatch<React.SetStateAction<Site>>;
};

const MOON_R = 1.4;

export default function Scene({ utc, siteA, setSiteA }: SceneProps) {
    const sunDir = useMemo(() => {
        const safeUtc = utc ?? new Date();
        return sunDirectionFromUTC(safeUtc).clone().normalize();
    }, [utc]);

    const markerPos = useMemo(() => {
        const p = latLonToXYZ(siteA.latDeg, siteA.lonDeg, MOON_R);
        return p.add(p.clone().normalize().multiplyScalar(0.01));
    }, [siteA.latDeg, siteA.lonDeg]);

    return (
        <>
            {/* REQUIRED props per your TS errors */}
            <SunLight sunDir={sunDir} />
            <SunViz position={markerPos} />

            {/* IMPORTANT: no onPick prop (your component doesn't support it) */}
            <GlobalMoon albedoUrl="/textures/moon/moon_albedo_4k.jpg" />

            <SiteMarker position={markerPos} />

            <fog attach="fog" args={["#05060A", 6, 18]} />
        </>
    );
}
