import React, { useState } from "react";
import Key from "../assets/key.png";
import Bus from "../assets/Bus.png";
import User from "../assets/User.png";
import Lock from "../assets/Lock.png";
import Google from "../assets/Google.png";
import facebook from "../assets/Facebook.png";
import Apple from "../assets/Apple.png";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [input1, onChangeInput1] = useState("");
  const [input2, onChangeInput2] = useState("");
  const [input3, onChangeInput3] = useState("");
  
  const nav = useNavigate()
  const navOccupancy=()=>{
    nav("/occupancy")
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
        {/* Bus Image */}
        <img
          src={Bus}
          style={{
            width: "100%",
            maxHeight: 150,
            objectFit: "contain",
            marginBottom: 15,
          }}
          alt="bus"
        />

        {/* Title */}
        <h2 style={{ color: "#395886", marginBottom: 5 ,fontFamily:"angkor,sans-serif"}}>BUS-SEVA</h2>
        <p style={{ fontSize: 12, color: "#666", textAlign: "center", marginBottom: 25 }}>
          Asli samay vich bus tracking. Har vaar bharosa jog.
        </p>

        {/* Username */}
        <div style={inputBoxStyle}>
          <img
            src={User}
            style={iconStyle}
            alt="user"
          />
          <input
            placeholder="Enter the username"
            value={input1}
            onChange={(e) => onChangeInput1(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Password */}
        <div style={inputBoxStyle}>
          <img
            src={Lock}
            style={iconStyle}
            alt="lock"
          />
          <input
            type="password"
            placeholder="Enter the password"
            value={input2}
            onChange={(e) => onChangeInput2(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Re-enter Password */}
        <div style={inputBoxStyle}>
          <img
            src={Key}
            style={keyStyle}
            alt="lock"
          />
          <input
            type="password"
            placeholder="Re-enter the password"
            value={input3}
            onChange={(e) => onChangeInput3(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Sign Up Button */}
        <button style={btnStyle} onClick={navOccupancy}>
          Sign Up
        </button>

        {/* Divider */}
        <p style={{ fontSize: 12, color: "#666", margin: "15px 0" }}>
          – Or sign up with –
        </p>

        {/* Social Buttons */}
        <div style={{ display: "flex", gap: 25 }}>
          <img
            src={Google}
            style={socialIcon}
            alt="google"
          />
          <img
            src={facebook}
            style={socialIcon}
            alt="facebook"
          />
          <img
            src={Apple}
            style={socialIcon}
            alt="apple"
          />
        </div>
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
};
const keyStyle = {
  width: 20,
  height: 15,
};

const inputStyle = {
  flex: 1,
  border: "none",
  outline: "none",
  background: "transparent",
  fontSize: 13,
  paddingLeft: 8,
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
