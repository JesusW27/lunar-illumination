"use client";

import * as THREE from "three";

type Props = {
    position: THREE.Vector3;
    size?: number;
};

export default function SiteMarker({ position, size = 0.03 }: Props) {
    return (
        <mesh position={position}>
            <sphereGeometry args={[size, 24, 24]} />
            <meshStandardMaterial />
        </mesh>
    );
}
