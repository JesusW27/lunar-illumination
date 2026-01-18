"use client";

import { useMemo } from "react";
import * as THREE from "three";

export default function Terrain() {
    const geom = useMemo(() => {
        const g = new THREE.PlaneGeometry(10, 10, 220, 220);
        g.rotateX(-Math.PI / 2);

        const pos = g.attributes.position as THREE.BufferAttribute;

        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const z = pos.getZ(i);

            const h1 = 0.28 * Math.sin(0.55 * x) * Math.cos(0.55 * z);
            const h2 = 0.12 * Math.sin(1.6 * x + 0.7) * Math.cos(1.3 * z - 0.2);
            const h3 = 0.06 * Math.sin(3.1 * x) * Math.sin(2.4 * z);

            const r = Math.sqrt((x + 1.2) ** 2 + (z - 0.8) ** 2);
            const crater = -0.22 * Math.exp(-(r * r) / 1.1);

            pos.setY(i, h1 + h2 + h3 + crater);
        }

        g.computeVertexNormals();
        return g;
    }, []);

    const mat = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            color: new THREE.Color("#9aa0a6"),
            roughness: 0.95,
            metalness: 0.02,
        });
    }, []);

    return <mesh geometry={geom} material={mat} receiveShadow castShadow />;
}
