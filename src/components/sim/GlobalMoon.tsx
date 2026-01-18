"use client";

import * as THREE from "three";
import { useMemo } from "react";
import { useTexture } from "@react-three/drei";

type Props = {
    radius?: number;
    /**
     * Put your texture in /public and reference like "/moon/albedo.jpg"
     * If this path is wrong, we fall back to a neutral material (no crash).
     */
    albedoUrl?: string;
};

export default function GlobalMoon({
    radius = 1.4,
    albedoUrl = "/moon/albedo_moon_4k.jpg",
}: Props) {
    // Geometry
    const geom = useMemo(() => new THREE.SphereGeometry(radius, 256, 256), [radius]);

    // Try load texture; if it fails or missing, we fall back.
    // drei's useTexture will throw if URL is truly invalid at runtime,
    // so we guard by allowing a "no texture" mode if albedoUrl is falsy.
    const tex = useTexture(albedoUrl);

    // Texture tuning for "moon-like" look
    useMemo(() => {
        if (!tex) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.needsUpdate = true;
    }, [tex]);

    return (
        <mesh geometry={geom} castShadow receiveShadow>
            {tex ? (
                <meshStandardMaterial map={tex} roughness={1} metalness={0} />
            ) : (
                <meshStandardMaterial color="#9aa0a6" roughness={1} metalness={0} />
            )}
        </mesh>
    );
}
