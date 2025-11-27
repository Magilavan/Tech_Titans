import React from "react";
import HomeBusLogo from "../assets/HomeBusLogo.png";
import HomeLogo from "../assets/HomeLogo.png";
import BusLogo from "../assets/BusLogo.png";
import Menu from "../assets/menu.png";
import Speaker from "../assets/speaker.png";
import Back from "../assets/back.png";
import Filter from "../assets/Filter.png";
import DesertBus from "../assets/DesertBus.png";
import { useNavigate } from "react-router-dom";

export default function BusSchedule() {
	const nav = useNavigate()
	const navHome=()=>{
		nav("/home")
	}
	const navReport=()=>(
		nav("/report")
	)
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
			{/* Card Container */}
			<div
				style={{
					width: 375,
					height: 750,
					background: "#F5F7FA",
					borderRadius: 20,
					display: "flex",
					flexDirection: "column",
					overflow: "hidden",
					boxShadow: "0px 6px 15px rgba(0,0,0,0.2)",
				}}
			>
				{/* Banner */}
				<div
					style={{
						width: "95%",
						height: 150,
						backgroundImage: `url(${DesertBus})`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-start",
						padding: 12,
						borderTopLeftRadius: 20,
						borderTopRightRadius: 20,
					}}
					onClick={navHome}
				>
					<img
						src={Back}
						alt="menu"
						style={{ width: 18, height: 18, objectFit: "contain" }}
					/>
					<div
						style={{
							width: 28,
							height: 28,
							borderRadius: 6,
							background: "#0000001A",
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
						}}
					>
						<img
							src={Filter}
							alt="profile"
							style={{ width: 18, height: 18, borderRadius: 4 }}
						/>
					</div>
				</div>

				{/* Title */}
				<h2
					style={{
						color: "#233862",
						fontSize: 16,
						fontWeight: "bold",
						margin: "15px 20px",
						fontFamily: "angkor,sans-serif",
						alignSelf: "flex-start",
					}}
				>
					Bus Scheduling and Timing:
				</h2>

				{/* Bus Schedule List */}
				<div
					style={{
						flex: 1,
						padding: "0 15px",
						display: "flex",
						flexDirection: "column",
						gap: 10,
						overflowY: "auto",
					}}
				>
					{[...Array(8)].map((_, i) => (
						<div
							key={i}
							style={{
								display: "flex",
								alignItems: "center",
								background: "#FFFFFF",
								borderRadius: 12,
								padding: "12px 15px",
								boxShadow: "0px 2px 4px rgba(0,0,0,0.05)",
								width: "calc(100% - 30px)", // Adjusted for padding
								alignSelf: "center", // Center the list item
							}}
						>
							<img
								src={HomeBusLogo}
								alt="bus"
								style={{ width: 40, height: 40, marginRight: 12 }}
							/>
							<div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
								<span
									style={{
										fontSize: 14,
										fontWeight: "bold",
										color: "#233862",
										marginBottom: 2,
									}}
								>
									Bus no - 3D
								</span>
								<span style={{ fontSize: 12, color: "#676767" }}>
									Timing - 8:00 am
								</span>
							</div>
						</div>
					))}
				</div>

				{/* Bottom Navigation */}
				<div
					style={{
					flexShrink: 0,
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					padding: "10px 27px",
					borderTop: "1px solid #ddd",
					background: "#fff",
					}}
				>
					<div
					style={{
						flexShrink: 0,
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						gap: 5,
					}}
					onClick={navHome}
					>
					<img
						src={
						"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8481e445-ffbd-4eb6-9ae1-2e5079008f1f"
						}
						style={{
						width: 16,
						height: 16,
						objectFit: "fill",
						}}
					/>
					<span
						style={{
						color: "#608EC9",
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
						src={
						"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ec805848-9685-4ea2-a8bc-c7c3a216c81b"
						}
						style={{
						width: 21,
						height: 21,
						objectFit: "fill",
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
					onClick={navReport}
					>
					<img
						src={
						"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/2103c062-49df-4520-91f4-0f96f462aaa8"
						}
						style={{
						width: 23,
						height: 23,
						objectFit: "fill",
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
						src={
						"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c7a515a4-9518-469e-83cf-0a9cd804f855"
						}
						style={{
						width: 24,
						height: 24,
						objectFit: "fill",
						}}
					/>
					<span
						style={{
						color: "#909090",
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
}