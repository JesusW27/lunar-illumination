"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useState } from "react";

export default function LodController({
    threshold = 2.2,
    children,
}: {
    threshold?: number; // distance at which tile turns on
    children: (isZoomedIn: boolean) => React.ReactNode;
}) {
    const { camera } = useThree();
    const [isZoomedIn, setIsZoomedIn] = useState(false);

    useFrame(() => {
        const d = camera.position.length(); // camera distance from origin
        const next = d < threshold;
        if (next !== isZoomedIn) setIsZoomedIn(next);
    });

    return <>{children(isZoomedIn)}</>;
}
