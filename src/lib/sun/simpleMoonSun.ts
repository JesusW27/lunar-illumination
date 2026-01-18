import * as THREE from "three";

const DEG = Math.PI / 180;

// Simple season-ish model: sun direction rotates over a year with small "declination" swing
export function sunDirectionFromUTC(utc: Date): THREE.Vector3 {
    // Safety
    const d = utc ?? new Date();

    const year = d.getUTCFullYear();
    const start = Date.UTC(year, 0, 1);
    const now = d.getTime();
    const dayOfYear = (now - start) / (1000 * 60 * 60 * 24);

    // 0..1 over the year
    const tYear = (dayOfYear % 365.2422) / 365.2422;

    // Ecliptic longitude around year
    const lambda = 2 * Math.PI * tYear;

    // Moon obliquity ~1.54 deg (very small). We'll use a sinusoidal declination.
    const eps = 1.54 * DEG;
    const decl = Math.sin(lambda) * eps;

    // Build direction in an inertial-ish frame:
    // x-z plane is "ecliptic plane", y is "north"
    // At lambda=0 -> +x
    const x = Math.cos(decl) * Math.cos(lambda);
    const y = Math.sin(decl);
    const z = Math.cos(decl) * Math.sin(lambda);

    return new THREE.Vector3(x, y, z).normalize();
}

// Moon synodic day ≈ 29.53 days (sun-relative day/night cycle).
// If you want star-relative spin, use 27.321661d. For illumination, synodic is the one that “feels right”.
const LUNAR_SYNOTHIC_DAYS = 29.530588;

export function moonSpinAngleFromUTC(utc: Date): number {
    const d = utc ?? new Date();
    const ms = d.getTime();
    const periodMs = LUNAR_SYNOTHIC_DAYS * 86400 * 1000;
    const phase = (ms % periodMs) / periodMs; // 0..1
    return phase * 2 * Math.PI;
}
