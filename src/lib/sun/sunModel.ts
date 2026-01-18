import * as THREE from "three";

/**
 * v1 sun direction model (visual + plausible).
 * time: normalized [0..1]
 * latitudeDeg: [-90..90]
 */
export function sunDirectionUnit(
    time: number,
    latitudeDeg: number
): THREE.Vector3 {
    const lat = THREE.MathUtils.degToRad(latitudeDeg);

    // Sun elevation amplitude decreases toward poles
    const elevAmp = Math.max(0.05, Math.cos(lat));

    const az = time * Math.PI * 2;

    // Elevation varies sinusoidally
    const elev = Math.asin(Math.sin(az) * elevAmp * 0.95);

    const x = Math.cos(elev) * Math.cos(az);
    const z = Math.cos(elev) * Math.sin(az);
    const y = Math.sin(elev);

    const v = new THREE.Vector3(x, y, z);
    v.normalize();
    return v;
}
