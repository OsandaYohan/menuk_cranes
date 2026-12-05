import { ImageResponse } from "next/og";

export const alt = "Menuk Cranes: Japanese cranes for sale in Sri Lanka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default link preview for Facebook and WhatsApp. Crane pages use the crane's main photo when it has one. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e1822", padding: 72, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, background: "#f2a900", borderRadius: 10 }} />
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>MENUK CRANES</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>Japanese Engineering.</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, color: "#f2a900" }}>Sri Lankan Expertise.</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#aeb9c4" }}>Kato · Tadano · Kobelco cranes for sale in Sri Lanka</div>
        </div>
      </div>
    ),
    size,
  );
}
