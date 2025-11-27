import React from "react";
import Buspage1Tracking from "../assets/BusTracking.png";
import { useNavigate } from "react-router-dom";
export default function BusTracking1() {
  const nav = useNavigate()
  const navHome=()=>{
    nav("/home")
  }
  const navScheduling=()=>{
    nav("/scheduling")
  }
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:"#fff", // same gradient style
      }}
    >
      {/* Main container */}
      <div
        style={{
          width: "375px", // same size as SeatOccupancy
          height: "750px",
          background: "linear-gradient(45deg, #f6fafeff 50%, #a4c9faff 100%)",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Skip */}
        <div
          style={{
            position: "absolute",
            top: 15,
            right: 20,
            fontSize: "14px",
            color: "#233862",
            cursor: "pointer",
          }}
          onClick={navHome}
        >
          Skip →
        </div>

        {/* Title */}
        <h2
          style={{
            marginTop: "60px",
            fontSize: "22px",
            fontWeight: "bold",
            color: "#233862",
          }}
        >
          Bus Tracking
        </h2>

        {/* Illustration */}
        <img
          src={Buspage1Tracking}
          alt="Bus Illustration"
          style={{
            marginTop: "40px",
            width: "80%",
            maxWidth: "300px",
            height: "auto",
          }}
        />

        {/* Blue Arc at Bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: "200px",
            background: "#608EC9",
            borderTopLeftRadius: "50% 40%",
            borderTopRightRadius: "50% 40%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "40px 20px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <p style={{ fontSize: "22px", marginBottom: "10px" ,fontWeight: "bold",color:"#233862"}}>
            Track Your bus in reality
          </p>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.4",
              marginBottom: "30px",
            }}
          >
            Track your bus in real-time and never<br></br> wait at stops unnecessarily.
          </p>

          {/* Arrow button */}
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              backgroundColor: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
            onClick={navScheduling}
          >
            <span style={{ color: "#608EC9", fontSize: "30px" }}>→</span>
          </div>
        </div>
      </div>
    </div>
  );
}
