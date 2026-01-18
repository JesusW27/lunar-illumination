"use client";

import * as THREE from "three";
import { useMemo } from "react";

// Simple deterministic pseudo-noise (fast & good enough for v1 visuals)
function hash(n: number) {
    return (Math.sin(n) * 43758.5453123) % 1;
}

function noise2D(x: number, y: number) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;

    const n00 = hash(xi * 157.0 + yi * 113.0);
    const n10 = hash((xi + 1) * 157.0 + yi * 113.0);
    const n01 = hash(xi * 157.0 + (yi + 1) * 113.0);
    const n11 = hash((xi + 1) * 157.0 + (yi + 1) * 113.0);

    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);

    const nx0 = n00 * (1 - u) + n10 * u;
    const nx1 = n01 * (1 - u) + n11 * u;
    return nx0 * (1 - v) + nx1 * v;
}

function fbm(x: number, y: number) {
    let value = 0;
    let amp = 0.55;
    let freq = 1.0;
    for (let i = 0; i < 5; i++) {
        value += amp * noise2D(x * freq, y * freq);
        freq *= 2.0;
        amp *= 0.5;
    }
    return value; // ~0..1
}

export default function Moon() {
    const geom = useMemo(() => {
        // Higher segments = smoother sphere. Don’t go insane yet.
        const radius = 1.4;
        const g = new THREE.SphereGeometry(radius, 256, 256);

        const pos = g.attributes.position as THREE.BufferAttribute;
        const v = new THREE.Vector3();

        for (let i = 0; i < pos.count; i++) {
            v.set(pos.getX(i), pos.getY(i), pos.getZ(i));

            // Convert to spherical-ish coords to drive noise
            const u = 0.5 + Math.atan2(v.z, v.x) / (2 * Math.PI);
            const w = 0.5 - Math.asin(v.y / radius) / Math.PI;

            // Base roughness + crater-ish depressions
            const n = fbm(u * 6.0, w * 6.0);               // 0..1
            const rough = (n - 0.5) * 0.06;               // small displacement

            // Add a few “crater belts” using warped noise (cheap fake craters)
            const c = fbm(u * 18.0 + 2.1, w * 18.0 - 1.7);
            const crater = -Math.pow(Math.max(0, c - 0.62), 2) * 0.18;

            const disp = rough + crater;

            // Displace along normal (radially)
            v.normalize().multiplyScalar(radius * (1 + disp));

            pos.setXYZ(i, v.x, v.y, v.z);
        }

        g.computeVertexNormals();
        return g;
    }, []);

    const mat = useMemo(() => {
        return new THREE.MeshStandardMaterial({
            color: new THREE.Color("#a9adb3"),
            roughness: 0.98,
            metalness: 0.02,
        });
    }, []);

    return <mesh geometry={geom} material={mat} receiveShadow castShadow />;
}
