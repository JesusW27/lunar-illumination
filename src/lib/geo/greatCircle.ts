export function greatCircleKm(a: { latDeg: number; lonDeg: number }, b: { latDeg: number; lonDeg: number }) {
    const R = 1737.4; // Moon mean radius in km
    const toRad = (d: number) => (d * Math.PI) / 180;

    const lat1 = toRad(a.latDeg);
    const lon1 = toRad(a.lonDeg);
    const lat2 = toRad(b.latDeg);
    const lon2 = toRad(b.lonDeg);

    const dLat = lat2 - lat1;
    const dLon = lon2 - lon1;

    const sinDLat = Math.sin(dLat / 2);
    const sinDLon = Math.sin(dLon / 2);

    const h =
        sinDLat * sinDLat +
        Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;

    const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    return R * c;
}
