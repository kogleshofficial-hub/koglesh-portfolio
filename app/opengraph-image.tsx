import { ImageResponse } from "next/og";

export const alt = "Koglesh R. Murugan — aspiring lawyer interested in law, technology and digital evidence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px", background: "#0b0b0c", color: "#f2f0ed", fontFamily: "Arial, Helvetica, sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)", backgroundSize: "48px 48px", opacity: .45 }} />
      <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 19, letterSpacing: "3px", color: "#d99a8d" }}>
        <div style={{ width: 42, height: 42, border: "1px solid #8c554c", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#f2f0ed", fontSize: 22, letterSpacing: 0 }}>K</div>
        STUDENT · MALAYSIA · LAW + TECHNOLOGY
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1000 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 86, lineHeight: 0.98, letterSpacing: "-5px", fontWeight: 700 }}>
          <div style={{ display: "flex" }}>Law, evidence</div>
          <div style={{ display: "flex", color: "#d99a8d" }}>and technology.</div>
        </div>
        <div style={{ fontSize: 25, lineHeight: 1.45, color: "#b7b1ac" }}>An aspiring legal career · a technical background · a focus on digital evidence</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #383434", paddingTop: 20, fontSize: 17, letterSpacing: "2px", color: "#aaa39d" }}>
        <span>KOGLESH R. MURUGAN</span><span>SPM 2027 · MALAYSIA</span>
      </div>
    </div>,
    { ...size }
  );
}
