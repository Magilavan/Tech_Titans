import React, { useState } from "react";
import TravelSchedule from "../assets/travelshedule.png";
import HomeLogo from "../assets/HomeLogo.png";
import BusLogo from "../assets/BusLogo.png";
import Menu from "../assets/menu.png";
import Speaker from "../assets/speaker.png";
import { useNavigate } from "react-router-dom";

const Bus = (props) => {
    const nav = useNavigate()
    const navHome=()=>{
        nav("/home")
    }
	const navReport=()=>(
		nav("/report")
	)
    const navSchedule=()=>(
        nav("/busSchedule")
    )
	const [from, setFrom] = useState("Gandhipuram");
	const [to, setTo] = useState("Kovaipudur");

	return (
		<div
			style={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				minHeight: "100vh",
				background: "#E5E5E5",
			}}
		>
			{/* Main Container */}
			<div
				style={{
					width: 375,
					height: 750,
					background: "#FFFFFF",
					borderRadius: 20,
					overflow: "hidden",
					boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
				}}
			>
				<div
					style={{
						flex: 1,
						display: "flex",
						flexDirection: "column",
						background: "#EDF2F8",
					}}
				>
					{/* Banner Background */}
					<div
						style={{
							height: 210,
							marginTop: 40,
							marginLeft: 35,
							marginRight: 35,
							borderRadius: 15,
							backgroundImage: `url(${TravelSchedule})`,
							backgroundSize: "cover",
							backgroundPosition: "center",
						}}
					/>
					{/* Bus Schedule Section */}
					<div
						style={{

							alignSelf: "stretch",
							display: "flex",
							flexDirection: "column",
							background: "#CFD7E2",
							borderTopLeftRadius: 20,
							borderTopRightRadius: 20,
							paddingTop: 16,
							paddingBottom: 50,
							marginTop: 185, // Adjusted margin to lower the section
						}}
					>
						<span
							style={{
								color: "#233862",
								fontSize: 15,
								fontWeight: "bold",
								marginBottom: 15,
								marginLeft: 27,
								textAlign: "center" // Centered the heading
							}}
						>
							{"Bus Schedule"}
						</span>

						{/* From Dropdown */}
						<div
							style={{
								alignSelf: "stretch",
								display: "flex",
								flexDirection: "column",
								marginBottom: 18,
								marginLeft: 24,
								marginRight: 24,
								gap: 6,
								CornerRadius: 7.72,
							}}
						>
							<span
								style={{
									color: "#233862",
									fontSize: 12,
									fontWeight: "bold",
								}}
							>
								{"From"}
							</span>
							<select
								value={from}
								onChange={(e) => setFrom(e.target.value)}
								style={{
									width: "100%",
									background: "#FFFFFF",
									borderRadius: 7,
									border: "1px solid #ccc",
									padding: "12px 10px",
									fontSize: 12,
									color: "#233862",
								}}
							>
								<option value="Gandhipuram">Gandhipuram</option>
								<option value="Ukkadam">Ukkadam</option>
								<option value="Singanallur">Singanallur</option>
								<option value="Peelamedu">Peelamedu</option>
							</select>
						</div>

						{/* To Dropdown */}
						<div
							style={{
								alignSelf: "stretch",
								display: "flex",
								flexDirection: "column",
								marginBottom: 25,
								marginLeft: 24,
								marginRight: 24,
								gap: 6,
							}}
						>
							<span
								style={{
									color: "#233862",
									fontSize: 12,
									fontWeight: "bold",
								}}
							>
								{"To"}
							</span>
							<select
								value={to}
								onChange={(e) => setTo(e.target.value)}
								style={{
									width: "100%",
									background: "#FFFFFF",
									borderRadius: 7,
									border: "1px solid #ccc",
									padding: "12px 10px",
									fontSize: 12,
									color: "#233862",
								}}
							>
								<option value="Kovaipudur">Kovaipudur</option>
								<option value="RS Puram">RS Puram</option>
								<option value="Town Hall">Town Hall</option>
								<option value="Sitra">Sitra</option>
							</select>
						</div>

						{/* Search Button */}
						<button
							onClick={navSchedule}
							style={{
								color: "#FFFFFF",
								fontSize: 12,
								fontWeight: "bold",
								marginLeft: 27,
								marginRight: 27,
								alignSelf: "stretch",
								background: "#608EC9",
								borderRadius: 7,
								border: "none",
								padding: "14px",
								cursor: "pointer",
							}}
						>
							Find Schedule & Timing
						</button>
					</div>
				</div>

				{/* Bottom Menu */}
				<div
					style={{
						alignSelf: "stretch",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						marginBottom: 25,
						marginLeft: 25,
						marginRight: 25,
					}}
				>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 4,
						}}
                        onClick={navHome}
					>
						<img
							src={HomeLogo}
							style={{ width: 21, height: 21 }}
						/>
						<span style={{ color: "#909090", fontSize: 9 }}>{"Home"}</span>
					</div>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 3,
						}}
					>
						<img
							src={BusLogo}
							style={{ width: 21, height: 21 }}
						/>
						<span style={{ color: "#608EC9", fontSize: 9 }}>
							{"Bus timing"}
						</span>
					</div>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 2,
						}}
                        onClick={navReport}
					>
						<img
							src={Speaker}
							style={{ width: 21, height: 21 }}
						/>
						<span style={{ color: "#909090", fontSize: 9 }}>{"Report"}</span>
					</div>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 2,
						}}
					>
						<img
							src={Menu}
							style={{ width: 18, height: 18 }}
						/>
						<span style={{ color: "#909090", fontSize: 9 }}>{"Menu"}</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Bus;