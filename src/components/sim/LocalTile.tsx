"use client";

import * as THREE from "three";
import { useMemo } from "react";
import { latLonToXYZ } from "@/lib/geo/latlon";


export default function LocalTile({
    latDeg,
    lonDeg,
    sphereRadius = 1.4,
}: {
    latDeg: number;
    lonDeg: number;
    sphereRadius?: number;
}) {
    const { geom, mat, position, quaternion } = useMemo(() => {
        const R = sphereRadius;

        // Tile physical size in world units
        const size = 0.9; // adjust (0.6–1.2)
        const segments = 220; // high-res mesh

        // Build a plane and add procedural elevation (placeholder for real DEM)
        const g = new THREE.PlaneGeometry(size, size, segments, segments);

        const pos = g.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);

            // Simple crater-ish procedural height (replace with heightmap later)
            const r = Math.sqrt((x + 0.08) ** 2 + (y - 0.04) ** 2);
            const crater = -0.10 * Math.exp(-(r * r) / 0.02);

            const ridge = 0.03 * Math.sin(9 * x) * Math.cos(7 * y);
            const bump = 0.02 * Math.sin(18 * x + 0.7) * Math.sin(14 * y - 0.1);

            pos.setZ(i, crater + ridge + bump);
        }
        g.computeVertexNormals();

        const m = new THREE.MeshStandardMaterial({
            color: new THREE.Color("#a7aab0"),
            roughness: 0.98,
            metalness: 0.02,
        });

        // Place tile on sphere at lat/lon
        const p = latLonToXYZ(latDeg, lonDeg, R);

        // Align tile plane so its normal points outward from the sphere at that point.
        // Default plane normal is +Z in its local space; rotate +Z -> normal.
        const normal = p.clone().normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 0, 1),
            normal
        );

        // Slightly offset above the globe to avoid z-fighting
        const offset = normal.clone().multiplyScalar(0.015);
        p.add(offset);

        return { geom: g, mat: m, position: p, quaternion: q };
    }, [latDeg, lonDeg, sphereRadius]);

    return (
        <mesh
            geometry={geom}
            material={mat}
            position={[position.x, position.y, position.z]}
            quaternion={quaternion}
            castShadow
            receiveShadow
        />
    );
}
