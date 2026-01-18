import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 24, maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ fontSize: 44, marginBottom: 10 }}>Lunar Illumination</h1>
      <p style={{ fontSize: 18, opacity: 0.85, marginBottom: 24 }}>
        A 3D terrain simulator with a moving sun to visualize shadows and
        illumination on lunar-like surfaces.
      </p>

      <Link
        href="/sim"
        style={{
          display: "inline-block",
          padding: "12px 16px",
          borderRadius: 12,
          border: "1px solid rgba(255,255,255,0.18)",
          textDecoration: "none",
          color: "rgba(255,255,255,0.9)",
          background: "rgba(255,255,255,0.04)",
        }}
      >
        Launch Simulator →
      </Link>
    </main>
  );
}
