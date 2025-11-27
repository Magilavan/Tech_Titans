import React, { useState } from "react";
import Bus from "../assets/Bus.png";
import User from "../assets/User.png";
import Lock from "../assets/Lock.png";
import Google from "../assets/Google.png";
import facebook from "../assets/Facebook.png";
import Apple from "../assets/Apple.png";
import { useNavigate } from "react-router-dom";


export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate()
  const navOccupancy=()=>{
    nav("/occupancy")
  }
  const navSignUp=()=>{
    nav("/signup")
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "0px 6px 15px rgba(0,0,0,0.2)",
      }}
    >
      {/* Card Container */}
      <div
        className="mobile-container"
        style={{
          background: "linear-gradient(45deg, #dde8f0ff, #b2d0f7ff)",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        {/* Bus Logo */}
        <img
          src={Bus}
          alt="bus"
          style={{
            width: "100%",
            maxHeight: 150,
            objectFit: "contain",
            marginBottom: 15,
          }}
        />

        {/* Title */}
        <h2 style={{ color: "#395886", marginBottom: 5,fontFamily:"angkor,sans-serif" }}>BUS-SEVA</h2>
        <p
          style={{
            fontSize: 12,
            color: "#666",
            textAlign: "center",
            marginBottom: 25,
          }}
        >
          Asli samay vich bus tracking. Har vaar bharosa jog.
        </p>

        {/* Username */}
        <div style={inputBoxStyle}>
          <img
            src={User}
            alt="user"
            style={iconStyle}
          />
          <input
            type="text"
            placeholder="Enter the username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Password */}
        <div style={inputBoxStyle}>
          <img
            src={Lock}
            alt="lock"
            style={iconStyle}
          />
          <input
            type="password"
            placeholder="Enter the password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Sign In Button */}
        <button style={btnStyle} onClick={navOccupancy}>
          Sign In
        </button>

        {/* Forgot Password */}
        <p style={{ fontSize: 12, color: "#233862", marginBottom: 20 }}>
          Forget password? Get OTP via code
        </p>

        {/* Divider */}
        <p style={{ fontSize: 12, color: "#666", margin: "15px 0" }}>
          – Or sign in with –
        </p>

        {/* Social Icons */}
        <div style={{ display: "flex", gap: 25 }}>
          <img
            src={Google}
            alt="google"
            style={socialIcon}
          />
          <img
            src={facebook}
            alt="facebook"
            style={socialIcon}
          />
          <img
            src={Apple}
            alt="apple"
            style={socialIcon}
          />
        </div>

        {/* Footer */}
        <p style={{ fontSize: 12, color: "#676767", marginTop: 30 }}>
          Don’t have an account?{" "}
          <span style={{ color: "#2C80FD", cursor: "pointer" }} onClick={navSignUp}>Sign up</span>
        </p>
      </div>
    </div>
  );
}

/* ✅ Reusable Styles */
const inputBoxStyle = {
  display: "flex",
  alignItems: "center",
  background: "#E7EEF9",
  borderRadius: 25,
  border: "1px solid #98BDF4",
  padding: "10px 14px",
  marginBottom: 15,
  width: "100%",
  maxWidth: "300px",
  boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
};

const iconStyle = {
  width: 20,
  height: 20,
  marginRight: 10,
};

const inputStyle = {
  flex: 1,
  border: "none",
  outline: "none",
  background: "transparent",
  fontSize: 13,
  color: "#000",
};

const btnStyle = {
  background: "linear-gradient(180deg, #89ADDD, #608EC9)",
  borderRadius: 5,
  border: "none",
  padding: "12px",
  margin: "15px 0",
  cursor: "pointer",
  color: "#fff",
  fontSize: 15,
  fontWeight: "bold",
  width: "100%",
  maxWidth: "300px",
  boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
};

const socialIcon = {
  width: 60,
  height: 40,
  cursor: "pointer",
};
