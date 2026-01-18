"use client";

import * as THREE from "three";
import { useMemo } from "react";

export default function SunViz({ position }: { position: THREE.Vector3 }) {
    const geom = useMemo(() => new THREE.SphereGeometry(0.08, 32, 32), []);
    const mat = useMemo(
        () =>
            new THREE.MeshBasicMaterial({
                color: new THREE.Color("#ffd27a"),
            }),
        []
    );

    return <mesh geometry={geom} material={mat} position={[position.x, position.y, position.z]} />;
}
