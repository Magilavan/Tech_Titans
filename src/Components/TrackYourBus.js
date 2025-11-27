import React, { useState } from "react";
import MapImage from "../assets/map.png";
import BackIcon from "../assets/back.png";
import BellIcon from "../assets/bell.png";
import { useNavigate } from "react-router-dom";

export default function BusTracking() {
  const nav = useNavigate()
    const navNearByStops=()=>{
        nav("/near")
    }
	  const navHome=()=>{
 	   	nav("/home")
  	}
    const navTrackPage=()=>(
      nav("/trackPage")
    )
  const [input1, setInput1] = useState("");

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
            backgroundSize: "350px 540px", // 👈 manually set width & height
            backgroundRepeat: "no-repeat", // prevents tiling
            backgroundPosition: "top",  // keeps it centered
        }}
        >
        {/* Top bar: left+right icons and perfectly centered title */}
        <div style={{ position: "absolute", top: 12, left: 0, right: 0, zIndex: 3 }}>
          <div style={{ position: "relative", height: 28 }}>
            {/* left icon */}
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
              onClick={navHome}
            />
            {/* centered title */}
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
            {/* right icon */}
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

        {/* Flexible map space */}
        <div style={{ flex: 1 }} />

        {/* Bottom info card (consistent padding + box-sizing to align everything) */}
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
                background: "#fff",
                color: "#233862",
              }}
              onClick={navNearByStops}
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
                background: "#dce6f9",
                color: "#233862",
              }}
            >
              Track your bus
            </div>
          </div>

          {/* Info grid: remove default <p> margins and use clear spacing */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
              marginTop: 14,
              color: "#233862",
              fontSize: 14,
            }}
          >
            <div style={{ paddingRight: 2 }}>
              <div style={{ margin: 0, fontWeight: 700, color: "#9b2bd1", marginBottom: 6 }} onClick={navTrackPage}>
                Stops ↗
              </div>
              <div style={{ margin: 0 }}>Aathupalam pirivu stop</div>
            </div>

            <div style={{ paddingLeft: 2 }}>
              <div style={{ margin: 0, fontWeight: 700 }}>Duration</div>
              <div style={{ margin: 0 }}>30-45 mins</div>
            </div>

            <div style={{ paddingRight: 2 }}>
              <div style={{ margin: 0, fontWeight: 700 }}>Distance</div>
              <div style={{ margin: 0 }}>10 kms</div>
            </div>

            <div style={{ paddingLeft: 2 }}>
              <div style={{ margin: 0, fontWeight: 700 }}>Arrival time</div>
              <div style={{ margin: 0 }}>7:38 pm</div>
            </div>
          </div>

          {/* Occupancy bar: label + centered track + right-aligned count */}
          <div style={{ marginTop: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 13,
                color: "#233862",
                marginBottom: 8,
              }}
            >
              <div style={{ fontWeight: 600 }}>Occupancy</div>
              <div style={{ fontWeight: 600 }}>38/52</div>
            </div>

            <div
              style={{
                width: "100%",
                height: 10,
                background: "#e6e9ef",
                borderRadius: 6,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(38 / 52) * 100}%`,
                  height: "100%",
                  background: "linear-gradient(90deg,#9bc9ff,#608EC9)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
