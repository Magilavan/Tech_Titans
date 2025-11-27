import React, { use } from "react";
import Home from "./Home";
import HomeLogo from "../assets/HomeLogo.png";
import BusLogo from "../assets/BusLogo.png";
import Menu from "../assets/menu.png";
import Speaker from "../assets/speaker.png";
import Back from "../assets/back.png";
import { useNavigate } from "react-router-dom";
const ReportIssue = (props) => {
    const nav = useNavigate()
    const navHome=()=>{
        nav("/home")
    }
	const navBus=()=>{
		nav("/busTime")
	}
	return (
		<div
			style={{
				minHeight: "100vh",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				background: "#E5E5E5",
				padding: 10,
			}}
		>
			<div
				style={{
					width: 375,
					height: 812,
					background: "#EDF2F8",
					borderRadius: 20,
					boxShadow: "0px 6px 15px rgba(0,0,0,0.2)",
					display: "flex",
					flexDirection: "column",
					overflow: "hidden",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						padding: "16px 20px",
						justifyContent: "space-between",
					}}
					onClick={navHome}
				>
					<img
						src={Back}
						style={{
							width: 18,
							height: 18,
							objectFit: "contain",
						}}
					/>
					<span
						style={{
							color: "#233862",
							fontSize: 15,
							fontWeight: "bold",
						}}
					>
						{"Report Issue"}
					</span>
					<div style={{ width: 18, height: 18 }} />
				</div>
				<div
					style={{
						alignSelf: "stretch",
						display: "flex",
						flexDirection: "column",
						alignItems: "flex-start",
						padding: "11px 15px",
						gap: 7,
					}}
				>
					<span
						style={{
							color: "#233862",
							fontSize: 14,
							fontWeight: "bold",
						}}
					>
						{"Select Category"}
					</span>
					<select
						style={{
							height: 30,
							alignSelf: "stretch",
							background: "#CFD7E2",
							borderRadius: 7,
							border: "none",
							padding: "0 10px",
							fontSize: 14,
							color: "#233862",
							appearance: "none",
							WebkitAppearance: "none",
							MozAppearance: "none",
							backgroundImage:
								'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")',
							backgroundRepeat: "no-repeat",
							backgroundPosition: "right 10px center",
							backgroundSize: "1em",
						}}
					>
						<option value="">Select a category</option>
						<option value="bus_issue">Bus Issue</option>
						<option value="timing_problem">Timing Problem</option>
						<option value="app_bug">App Bug</option>
						<option value="other">Other</option>
					</select>
				</div>
				<div
					style={{
						alignSelf: "stretch",
						display: "flex",
						flexDirection: "column",
						marginBottom: 44,
						padding: "0 15px",
					}}
				>
					<span
						style={{
							color: "#233862",
							fontSize: 14,
							fontWeight: "bold",
						}}
					>
						{"Description"}
					</span>
					<textarea
						style={{
							height: 141,
							alignSelf: "stretch",
							background: "#FFFFFF",
							marginTop: 11,
							marginBottom: 11,
							border: "1px solid #CFD7E2",
							borderRadius: 5,
							padding: 10,
							resize: "none",
							fontFamily: "inherit",
							fontSize: 14,
							color: "#233862",
						}}
						placeholder="Please describe the issue..."
					/>
				</div>
				<span
					style={{
						color: "#233862",
						fontSize: 14,
						fontWeight: "bold",
						marginBottom: 15,
						marginLeft: 15,
					}}
				>
					{"Attachments"}
				</span>
				<div
					style={{
						alignSelf: "stretch",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						borderRadius: 8,
						border: `2px dashed #3A4754`,
						padding: "58px 26px 41px",
						marginBottom: 13,
						marginLeft: 17,
						marginRight: 17,
						gap: 24,
					}}
				>
					<div
						style={{
							alignSelf: "stretch",
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
						}}
					>
						<div
							style={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								paddingBottom: 1,
								marginBottom: 8,
							}}
						>
							<span
								style={{
									color: "#233862",
									fontSize: 18,
									fontWeight: "bold",
								}}
							>
								{"Add Media"}
							</span>
						</div>
						<span
							style={{
								color: "#233862",
								fontSize: 14,
								textAlign: "center",
								marginBottom: 1,
							}}
						>
							{"Attach images or videos to help explain the issue."}
						</span>
					</div>
					<button
						style={{
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							background: "#233862",
							borderRadius: 8,
							border: "none",
							padding: "9px 18px",
							textAlign: "left",
						}}
						onClick={() => alert("Pressed!")}
					>
						<span
							style={{
								color: "#FFFFFF",
								fontSize: 14,
								fontWeight: "bold",
							}}
						>
							{"Upload"}
						</span>
					</button>
				</div>
				<button
					style={{
						alignSelf: "stretch",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						background: "#608EC9",
						borderRadius: 8,
						border: "none",
						padding: "12px 9px",
						marginTop: 12,
						marginBottom: 25,
						marginLeft: 9,
						marginRight: 9,
						textAlign: "left",
					}}
					onClick={() => alert("Pressed!")}
				>
					<div
						style={{
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							paddingBottom: 1,
						}}
					>
						<span
							style={{
								color: "#FFFFFF",
								fontSize: 16,
								fontWeight: "bold",
							}}
						>
							{"Submit Report"}
						</span>
					</div>
				</button>
				<div
					style={{
						alignSelf: "stretch",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						padding: "0 25px",
						marginBottom: 14,
					}}
				>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							padding: "2px",
							gap: 5,
						}}
                        onClick={navHome}
					>
						<img
							src={HomeLogo}
							style={{
								width: 21,
								height: 21,
								objectFit: "contain",
							}}
                            
						/>
						<span
							style={{
								color: "#909090",
								fontSize: 9,
							}}
                            
						>
							{"Home"}
						</span>
					</div>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 3,
						}}
						onClick={navBus}
					>
						<img
							src={BusLogo}
							style={{
								width: 21,
								height: 21,
								objectFit: "contain",
							}}
						/>
						<span
							style={{
								color: "#909090",
								fontSize: 9,
							}}
						>
							{"Bus timing"}
						</span>
					</div>
                    <div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 1,
						}}
					>
						<img
							src={Speaker}
							style={{
								width: 24,
								height: 24,
								objectFit: "contain",
							}}
						/>
						<span
							style={{
								color: "#909090",
								fontSize: 9,
							}}
						>
							{"Report"}
						</span>
					</div>
					<div
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 1,
						}}
					>
						<img
							src={Menu}
							style={{
								width: 23,
								height: 23,
								objectFit: "contain",
							}}
						/>
						<span
							style={{
								color: "#608EC9",
								fontSize: 9,
							}}
						>
							{"Menu"}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ReportIssue;