"use client";

import * as THREE from "three";
import { useMemo } from "react";

type Props = {
    sunDir: THREE.Vector3; // MUST be provided
};

export default function SunLight({ sunDir }: Props) {
    // Put the directional light far away in the sun direction
    const lightPos = useMemo(() => {
        const d = 12;
        return new THREE.Vector3(sunDir.x * d, sunDir.y * d, sunDir.z * d);
    }, [sunDir]);

    return (
        <>
            <directionalLight
                position={lightPos}
                intensity={2.0}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />
            <ambientLight intensity={0.08} />
        </>
    );
}
