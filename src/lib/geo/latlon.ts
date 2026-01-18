import * as THREE from "three";

export function latLonToXYZ(latDeg: number, lonDeg: number, radius: number) {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;

    // Convention:
    // lat: +north, -south
    // lon: +east
    const x = radius * Math.cos(lat) * Math.cos(lon);
    const z = radius * Math.cos(lat) * Math.sin(lon);
    const y = radius * Math.sin(lat);

    return new THREE.Vector3(x, y, z);
}

export function xyzToLatLon(v: THREE.Vector3) {
    const r = v.length();
    const lat = Math.asin(v.y / r);
    const lon = Math.atan2(v.z, v.x);

    return {
        latDeg: (lat * 180) / Math.PI,
        lonDeg: (lon * 180) / Math.PI,
    };
}
