import React, { useState } from "react";
import MapImage from "../assets/map.png";
import BackIcon from "../assets/back.png";
import BellIcon from "../assets/bell.png";
import { useNavigate } from "react-router-dom";

export default function BusTracking2() {
  const [input1, setInput1] = useState("");
  const nav = useNavigate()
  const navMap=()=>{
    nav("/map")
  }

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
      }}
    >
      {/* Phone container */}
      <div
        style={{
          width: 375,
          height: 750,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          position: "relative",
          backgroundImage: `url(${MapImage})`,
          backgroundSize: "350px 560px",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Top bar */}
        <div style={{ position: "absolute", top: 12, left: 0, right: 0, zIndex: 3 }}>
          <div style={{ position: "relative", height: 28 }}>
            <img
              src={BackIcon}
              alt="back"
              style={{
                position: "absolute",
                left: 12,
                top: 4,
                width: 20,
                height: 20,
                objectFit: "contain",
                cursor: "pointer",
                zIndex: 4,
              }}
              onClick={navMap}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                textAlign: "center",
                fontWeight: 700,
                color: "#233862",
                fontSize: 18,
                zIndex: 3,
              }}
            >
              BUS NO: 3D
            </div>
            <img
              src={BellIcon}
              alt="bell"
              style={{
                position: "absolute",
                right: 12,
                top: 4,
                width: 20,
                height: 20,
                objectFit: "contain",
                cursor: "pointer",
                zIndex: 4,
              }}
            />
          </div>
        </div>

        {/* Bottom info card */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "#f3f6fb",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            padding: "18px 20px",
            boxSizing: "border-box",
            zIndex: 5,
          }}
        >
          {/* Tabs (centered, with equal inner padding) */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <div
              style={{
                flex: 1,
                maxWidth: 170,
                textAlign: "center",
                padding: "10px 12px",
                borderRadius: 12,
                fontWeight: 700,
                background: "#dce6f9",
                color: "#233862",
              }}
            >
              Nearby stops
            </div>
            <div
              style={{
                flex: 1,
                maxWidth: 170,
                textAlign: "center",
                padding: "10px 12px",
                borderRadius: 12,
                fontWeight: 700,
                background: "#fff",
                color: "#233862",
              }}
              onClick={navMap}
            >
              Track your bus
            </div>
          </div>

          {/* Info section matching the image layout */}
          <div
            style={{
              background: "#E4EBF3",
              borderRadius: 12,
              padding: "20px", // Adjusted padding for the whole info block
              marginTop: 14,
              color: "#233862",
              fontSize: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 10, // Spacing between this row and 'Distance'
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontWeight: 700, marginBottom: 4 }}>Stops</span>
                <span>Aathupalam pirivu stop</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", textAlign: "right" }}>
                <span style={{ fontWeight: 700, marginBottom: 4 }}>Duration</span>
                <span>10 mins</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 700, marginBottom: 4 }}>Distance</span>
              <span>100 m</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}