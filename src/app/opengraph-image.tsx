import { ImageResponse } from "next/og";

export const alt = "Ai Dynamic Advisory: AI automation for South African businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "#f5f4ef",
                    color: "#17150f",
                    padding: 72,
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", fontSize: 30, fontWeight: 800, letterSpacing: 4 }}>
                    AI DYNAMIC <span style={{ color: "#ff4d00", marginLeft: 12 }}>ADVISORY</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -2 }}>
                        AI automation,
                    </div>
                    <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
                        built and run for you.
                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 26,
                        borderTop: "2px solid #17150f",
                        paddingTop: 24,
                    }}
                >
                    <span>Forward deployed engineering / South Africa</span>
                    <span style={{ color: "#ff4d00" }}>aiautomations.co.za</span>
                </div>
            </div>
        ),
        size
    );
}
