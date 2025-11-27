import React from "react";
import Reporting from "../assets/Reporting.png"; // ✅ place your image inside src/assets
import { useNavigate } from "react-router-dom";

export default function BusReporting() {
  const nav = useNavigate()
  const navHome=()=>{
    nav("/home")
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
      {/* Main container */}
      <div
        style={{
          width: "375px",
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

        {/* Title */}
        <h2
          style={{
            marginTop: "60px",
            fontSize: "22px",
            fontWeight: "bold",
            color: "#233862",
          }}
        >
          Bus Reporting
        </h2>

        {/* Illustration */}
        <img
          src={Reporting}
          alt="Bus Reporting"
          style={{
            marginTop: "40px",
            width: "80%",
            maxWidth: "300px",
            height: "auto",
          }}
        />

        {/* Blue Arc Bottom */}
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
          <p style={{ fontSize: "20px", marginBottom: "10px", fontWeight: "bold",color:"#233862" }}>
            Face any inconvenience? Report it.
          </p>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.4",
              marginBottom: "30px",
            }}
          >
            Easily report issues you face during <br></br>travel and help improve
            services.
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
            onClick={navHome}
          >
            <span style={{ color: "#608EC9", fontSize: "30px" }}>→</span>
          </div>
        </div>
      </div>
    </div>
  );
}
