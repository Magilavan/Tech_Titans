import React, {useState} from "react";
import Menu from "../assets/menu.png";
import BusLogo from "../assets/BusLogo.png";
import HomeLogo from "../assets/HomeLogo.png";
import Speaker from "../assets/speaker.png";
import HomeUser from "../assets/HomeUser.png";
import HomeBus from "../assets/HomeBus.png";
import Search from "../assets/Search.png";
import HomeMap from "../assets/HomeMap.png";
import HomeBusLogo from "../assets/HomeBusLogo.png";
import Location from "../assets/Location.png";
import { useNavigate } from "react-router-dom";

export default (props) => {
	const nav = useNavigate()
	const navMap=()=>{
 	   	nav("/map")
  	}
	const navReport=()=>(
		nav("/report")
	)
	const navBus=()=>{
		nav("/busTime")
	}
	const [input1, onChangeInput1] = useState('');
	const getPercentage = (value, total) => {
    if (!total || total === 0) return 0;
    return (value / total) * 100;
  };

  // Example occupancy values for buses
  const occupancy = 38;
  const capacity = 52;

  const occupancy2 = 28;
  const capacity2 = 52;

  const occupancy3 = 40;
  const capacity3 = 52;
	return (
        <div
			style={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				minHeight: "100vh",
				background: "#f0f2f5",
			}}
		>
			{/* Container starts here */}
			<div className="mobile-container">
		<div 
			style={{
				display: "flex",
				flexDirection: "column",
				background: "#FFFFFF",
			}}>
			<div 
				style={{
					minHeight: "100vh",
					alignSelf: "stretch",
					display: "flex",
					flexDirection: "column",
					alignItems: "flex-start",
					background: "#EDF2F8",
					padding: "10px",
				}}>
				<div 
					style={{
						alignSelf: "stretch",
						display: "flex",
						alignItems: "center",
						marginTop: 10,
						marginBottom: 35,
						marginLeft: 7,
						marginRight: 7,
						gap: 12,
					}}>
					<div 
						style={{
							flex: 1,
							display: "flex",
							flexDirection: "column",
							gap: 19,
						}}>
						<div 
							style={{
								alignSelf: "stretch",
								display: "flex",
								alignItems: "center",
								gap: 5,
							}}>
							<img
								src={HomeUser} 
								style={{
									width: 53,
									height: 54,
									objectFit: "fill",
								}}
							/>
							<div 
								style={{
									flexShrink: 0,
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-start",
									gap: 1,
								}}>
								<span 
									style={{
										color: "#000000",
										fontSize: 10,
										fontWeight: "bold",
									}} >
									{"Amisha ashiq Ali"}
								</span>
								<span 
									style={{
										color: "#000000",
										fontSize: 9,
									}} >
									{"Coonoor"}
								</span>
							</div>
						</div>
						<span 
							style={{
								color: "#0f0e0eff",
								fontSize: 27,
								fontWeight: "bold",
								marginLeft: 5,
								marginRight: 5,
							}} >
							{"Hello there,\nAmisha"}
						</span>
					</div>
					<img
						src={HomeBus} 
						style={{
							width: 176,
							height: 165,
							objectFit: "fill",
						}}
					/>
				</div>
				<div 
					style={{
						alignSelf: "stretch",
						display: "flex",
						alignItems: "center",
						background: "#FFFFFF",
						borderRadius: 25,
						paddingTop: 3,
						paddingBottom: 3,
						paddingLeft: 13,
						paddingRight: 13,
						marginBottom: 58,
						marginLeft: 21,
						marginRight: 21,
						boxShadow: "0px 2px 4px #00000040",
					}}>
					<img
						src={Search} 
						style={{
							width: 18,
							height: 18,
							marginTop: 3,
							marginBottom: 3,
							marginLeft: 3,
							marginRight: 12,
							objectFit: "fill",
						}}
					/>
					<input
						placeholder={"Enter Destination"}
						value={input1}
						onChange={(event)=>onChangeInput1(event.target.value)}
						style={{
							color: "#676767",
							fontSize: 11,
							fontWeight: "bold",
							flex: 1,
							alignSelf: "stretch",
							background: "none",
							border: "none",
							paddingTop: 13,
							paddingBottom: 13,
						}}
					/>
					<img
						src={HomeMap} 
						style={{
							borderRadius: 25,
							width: 85,
							height: 40,
							objectFit: "fill",
						}}
					/>
            
				</div><span 
					style={{
						color: "#233862",
						fontSize: 15,
						fontWeight: "bold",
						marginBottom: 10,
                        marginTop:-20,
						marginLeft: 28,
					}} >
					{"Hop on! Your ride is here."}
				</span>
                
				<div 
					style={{
						alignSelf: "stretch",
						display: "flex",
						flexDirection: "column",
						background: "#FFFFFF",
						borderRadius: 20,
						border: `1px solid #89ADDD`,
						paddingTop: 15,
						paddingBottom: 15,
						paddingLeft: 13,
						paddingRight: 13,
						marginBottom: 25,
						marginLeft: 21,
						marginRight: 21,
						gap: 9,
						boxShadow: "0px 2px 4px #00000040",
					}}
					onClick={navMap}>
					<div 
						style={{
							alignSelf: "stretch",
							display: "flex",
							alignItems: "flex-start",
							gap: 12,
						}}>
						<div 
							style={{
								flex: 1,
								display: "flex",
								alignItems: "center",
							}}>
							<img
								src={HomeBusLogo} 
								style={{
									width: 45,
									height: 45,
									marginRight: 9,
									objectFit: "fill",
								}}
							/>
							<div 
								style={{
									flexShrink: 0,
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-start",
									marginRight: 6,
									gap: 2,
								}}>
								<span 
									style={{
										color: "#233862",
										fontSize: 14,
										fontWeight: "bold",
									}} >
									{"Bus no: 3D"}
								</span>
								<div 
									style={{
										display: "flex",
										alignItems: "center",
									}}>
									<img
										src={Location} 
										style={{
											width: 15,
											height: 15,
											objectFit: "fill",
										}}
									/>
									<span 
										style={{
											color: "#676767",
											fontSize: 11,
										}} >
										{"at karumbukkadai"}
									</span>
								</div>
							</div>
						</div>
						<div 
							style={{
								flexShrink: 0,
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								paddingTop: 2,
								paddingBottom: 2,
								gap: 5,
							}}>
							<span 
								style={{
									color: "#616161",
									fontSize: 10,
								}} >
								{"30-35 mins"}
							</span>
							<div 
								style={{
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-start",
									background: "#608EC9",
									borderRadius: 5,
									paddingLeft: 16,
									paddingRight: 16,
								}}>
								<span 
									style={{
										color: "#FFFFFF",
										fontSize: 12,
									}} >
									{"Track"}
								</span>
							</div>
						</div>
					</div>
				<div
				style={{
					alignSelf: "stretch",
					background: "#DDEDFF",
					borderRadius: 10,
					padding: "6px 10px",
					display: "flex",
					flexDirection: "column",
					gap: 4,
				}}
				>
				<div
					style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					}}
				>
					<span
					style={{
						color: "#233862",
						fontSize: 10,
					}}
					>
					Occupancy
					</span>
					<span
					style={{
						color: "#233862",
						fontSize: 10,
					}}
					>
					{`${occupancy}/${capacity}`}
					</span>
				</div>
				<div
					style={{
					width: "100%",
					height: 8,
					background: "#BAD9FF",
					borderRadius: 5,
					overflow: "hidden",
					}}
				>
					<div
					style={{
						width: `${getPercentage(occupancy, capacity)}%`,
						height: "100%",
						background: "#608EC9",
					}}
					/>
				</div>
				</div>
				</div>
				<span 
					style={{
						color: "#233862",
						fontSize: 15,
						fontWeight: "bold",
						marginBottom: 13,
						marginLeft: 26,
					}} >
					{"Your Upcoming Rides"}
				</span>
				<div 
					style={{
						alignSelf: "stretch",
						background: "#FFFFFF",
						borderRadius: 20,
						border: `1px solid #89ADDD`,
						paddingTop: 7,
						paddingLeft: 14,
						paddingRight: 14,
						marginLeft: 20,
						marginRight: 20,
						boxShadow: "0px 2px 4px #00000040",
					}}>
					<div 
						style={{
							alignSelf: "stretch",
							display: "flex",
							flexDirection: "column",
							background: "#FFFFFF",
							borderBottom: `1px solid #B7B7B7`,
							paddingTop: 5,
							paddingBottom: 5,
							paddingLeft: 9,
							paddingRight: 9,
							gap: 8,
						}}>
						<div 
							style={{
								alignSelf: "stretch",
								display: "flex",
								alignItems: "center",
							}}>
							<img
								src={HomeBusLogo} 
								style={{
									width: 41,
									height: 41,
									marginRight: 9,
									objectFit: "fill",
								}}
							/>
							<div 
								style={{
									flex: 1,
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-start",
									marginRight: 12,
									gap: 1,
								}}>
								<span 
									style={{
										color: "#233862",
										fontSize: 12,
										fontWeight: "bold",
									}} >
									{"Bus no: 3f"}
								</span>
								<div 
									style={{
										alignSelf: "stretch",
										display: "flex",
										alignItems: "center",
									}}>
									<img
										src={Location} 
										style={{
											width: 13,
											height: 13,
											objectFit: "fill",
										}}
									/>
									<span 
										style={{
											color: "#676767",
											fontSize: 10,
											flex: 1,
										}} >
										{"at karumbukkadai"}
									</span>
								</div>
							</div>
							<div 
								style={{
									flexShrink: 0,
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									paddingTop: 2,
									paddingBottom: 2,
									gap: 4,
								}}>
								<span 
									style={{
										color: "#616161",
										fontSize: 9,
									}} >
									{"40-55 mins"}
								</span>
								<div 
									style={{
										display: "flex",
										flexDirection: "column",
										alignItems: "flex-start",
										background: "#608EC9",
										borderRadius: 4,
										paddingTop: 3,
										paddingBottom: 3,
										paddingLeft: 14,
										paddingRight: 14,
									}}>
									<span 
										style={{
											color: "#FFFFFF",
											fontSize: 11,
										}} >
										{"Track"}
									</span>
								</div>
							</div>
						</div>
						{/* PROGRESS BAR for Occupancy */}
					<div
					style={{
						alignSelf: "stretch",
						background: "#DDEDFF",
						borderRadius: 5,
						padding: "6px 0px",
						display: "flex",
						flexDirection: "column",
						gap: 4,
					}}
					>
					{/* Top Row: Occupancy left + Count right */}
					<div
						style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						}}
					>
						<span
						style={{
							color: "#233862",
							fontSize: 10,
						}}
						>
						Occupancy
						</span>
						<span
						style={{
							color: "#233862",
							fontSize: 10,
						}}
						>
						{`${occupancy}/${capacity}`}
						</span>
					</div>
					{/* Progress Bar */}
					<div
						style={{
						width: "100%",
						height: 8,
						background: "#BAD9FF",
						borderRadius: 5,
						overflow: "hidden",
						}}
					>
						<div
						style={{
							width: `${getPercentage(occupancy, capacity)}%`,
							height: "100%",
							background: "#608EC9",
						}}
						/>
					</div>
					</div>
					</div>
					<div 
						style={{
							alignSelf: "stretch",
							display: "flex",
							flexDirection: "column",
							background: "#FFFFFF",
							borderBottom: `1px solid #B7B7B7`,
							paddingTop: 5,
							paddingBottom: 5,
							paddingLeft: 9,
							paddingRight: 9,
							gap: 8,
						}}>
						<div 
							style={{
								alignSelf: "stretch",
								display: "flex",
								alignItems: "center",
							}}>
							<img
								src={HomeBusLogo} 
								style={{
									width: 41,
									height: 41,
									marginRight: 9,
									objectFit: "fill",
								}}
							/>
							<div 
								style={{
									flex: 1,
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-start",
									marginRight: 12,
									gap: 1,
								}}>
								<span 
									style={{
										color: "#233862",
										fontSize: 12,
										fontWeight: "bold",
									}} >
									{"Bus no: 5D"}
								</span>
								<div 
									style={{
										alignSelf: "stretch",
										display: "flex",
										alignItems: "center",
									}}>
									<img
										src={Location} 
										style={{
											width: 13,
											height: 13,
											objectFit: "fill",
										}}
									/>
									<span 
										style={{
											color: "#676767",
											fontSize: 10,
											flex: 1,
										}} >
										{"at karumbukkadai"}
									</span>
								</div>
							</div>
							<div 
								style={{
									flexShrink: 0,
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									paddingTop: 2,
									paddingBottom: 2,
									gap: 4,
								}}>
								<span 
									style={{
										color: "#616161",
										fontSize: 9,
									}} >
									{"40-55 mins"}
								</span>
								<div 
									style={{
										display: "flex",
										flexDirection: "column",
										alignItems: "flex-start",
										background: "#608EC9",
										borderRadius: 4,
										paddingTop: 3,
										paddingBottom: 3,
										paddingLeft: 14,
										paddingRight: 14,
									}}>
									<span 
										style={{
											color: "#FFFFFF",
											fontSize: 11,
										}} >
										{"Track"}
									</span>
								</div>
							</div>
						</div>
						{/* PROGRESS BAR for Occupancy */}
					<div
					style={{
						alignSelf: "stretch",
						background: "#DDEDFF",
						borderRadius: 10,
						padding: "6px 0px",
						display: "flex",
						flexDirection: "column",
						gap: 4,
					}}
					>
					{/* Top Row: Occupancy left + Count right */}
					<div
						style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						}}
					>
						<span
						style={{
							color: "#233862",
							fontSize: 10,
						}}
						>
						Occupancy
						</span>
						<span
						style={{
							color: "#233862",
							fontSize: 10,
						}}
						>
						{`${occupancy}/${capacity}`}
						</span>
					</div>

					{/* Progress Bar */}
					<div
						style={{
						width: "100%",
						height: 8,
						background: "#BAD9FF",
						borderRadius: 5,
						overflow: "hidden",
						}}
					>
						<div
						style={{
							width: `${getPercentage(occupancy, capacity)}%`,
							height: "100%",
							background: "#608EC9",
						}}
						/>
					</div>
					</div></div>

					{/* <div 
						style={{
							alignSelf: "stretch",
							display: "flex",
							flexDirection: "column",
							background: "#FFFFFF",
							borderBottom: `1px solid #B7B7B7`,
							paddingTop: 5,
							paddingBottom: 5,
							paddingLeft: 9,
							paddingRight: 9,
							gap: 8,
						}}>
						<div 
							style={{
								alignSelf: "stretch",
								display: "flex",
								alignItems: "center",
							}}>
							<img
								src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1bb09e24-9cb1-402b-9e97-fc7211b8666d"} 
								style={{
									width: 41,
									height: 41,
									marginRight: 9,
									objectFit: "fill",
								}}
							/>
							<div 
								style={{
									flex: 1,
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-start",
									marginRight: 12,
									gap: 1,
								}}>
								<span 
									style={{
										color: "#233862",
										fontSize: 12,
										fontWeight: "bold",
									}} >
									{"Bus no: 5D"}
								</span>
								<div 
									style={{
										alignSelf: "stretch",
										display: "flex",
										alignItems: "center",
									}}>
									<img
										src={"https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f5f67290-234d-42e4-b62c-6aa3e4591138"} 
										style={{
											width: 13,
											height: 13,
											objectFit: "fill",
										}}
									/>
									<span 
										style={{
											color: "#676767",
											fontSize: 10,
											flex: 1,
										}} >
										{"at karumbukkadai"}
									</span>
								</div>
							</div>
							<div 
								style={{
									flexShrink: 0,
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									paddingTop: 2,
									paddingBottom: 2,
									gap: 4,
								}}>
								<span 
									style={{
										color: "#616161",
										fontSize: 9,
									}} >
									{"40-55 mins"}
								</span>
								<div 
									style={{
										display: "flex",
										flexDirection: "column",
										alignItems: "flex-start",
										background: "#608EC9",
										borderRadius: 4,
										paddingTop: 3,
										paddingBottom: 3,
										paddingLeft: 14,
										paddingRight: 14,
									}}>
									<span 
										style={{
											color: "#FFFFFF",
											fontSize: 11,
										}} >
										{"Track"}
									</span>
								</div>
							</div>
						</div>
						
				<div
				style={{
					alignSelf: "stretch",
					background: "#DDEDFF",
					borderRadius: 10,
					padding: "6px 10px",
					display: "flex",
					flexDirection: "column",
					gap: 4,
				}}
				>
				
				<div
					style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					}}
				>
					<span
					style={{
						color: "#233862",
						fontSize: 10,
					}}
					>
					Occupancy
					</span>
					<span
					style={{
						color: "#233862",
						fontSize: 10,
					}}
					>
					{`${occupancy}/${capacity}`}
					</span>
				</div>

				
				<div
					style={{
					width: "100%",
					height: 8,
					background: "#BAD9FF",
					borderRadius: 5,
					overflow: "hidden",
					}}
				>
					<div
					style={{
						width: `${getPercentage(occupancy, capacity)}%`,
						height: "100%",
						background: "#608EC9",
					}}
					/>
				</div>
				</div>
				*/}
				</div> 
				<div 
					style={{
						height: 1,
						alignSelf: "stretch",
						background: "#FFFFFF",
						borderBottom: `1px solid #B7B7B7`,
						marginBottom: 19,
						marginLeft: 34,
						marginRight: 34,
					}}>
				</div>
				<div 
					style={{
						alignSelf: "stretch",
						display: "flex",
						alignItems: "center",
						marginBottom: 15,
						marginLeft: 27,
						marginRight: 27,
					}}>
					<div 
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							marginRight: 64,
							gap: 1,
						}}>
						<img
							src={HomeLogo} 
							style={{
								width: 20,
								height: 20,
								objectFit: "fill",
							}}
						/>
						<span 
							style={{
								color: "#608EC9",
								fontSize: 9,
							}} >
							{"Home"}
						</span>
					</div>
					<div 
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							marginRight: 64,
							gap: 2,
						}}
						onClick={navBus}>
						<img
							src={BusLogo} 
							style={{
								width: 20,
								height: 20,
								objectFit: "fill",
							}}
						/>
						<span 
							style={{
								color: "#909090",
								fontSize: 9,
							}} >
							{"Bus timing"}
						</span>
					</div>
					<div 
						onClick={navReport}
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 1,
						}}>
						<img
							src={Speaker} 
							style={{
								width: 20,
								height: 20,
								objectFit: "fill",
							}}
						/>
						<span 
							style={{
								color: "#909090",
								fontSize: 9,
							}} >
							{"Report"}
						</span>
					</div>
					<div 
						style={{
							flex: 1,
							alignSelf: "stretch",
						}}>
					</div>
					<div 
						style={{
							flexShrink: 0,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
						}}>
						<div 
							style={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
							}}>
							<img
								src={Menu} 
								style={{
									width: 20,
									height: 15,
									objectFit: "fill",
								}}
							/>
							<span 
								style={{
									color: "#909090",
									fontSize: 9,
								}} >
                                    <br></br>
								{"Menu"}
							</span>
						</div>
					</div>
				</div>
			</div>
            </div>
            </div>
		</div>
	)
}