import React from "react";
import Bus2Tracking from "../assets/BusTracking.png";
import Bell2 from "../assets/bell2.png";
import { useNavigate } from "react-router-dom";

export default (props) => {
  // Your bus stops with reached status
  const nav = useNavigate()
  const navHome=()=>{
    nav("/home")
  }
  const navReport=()=>(
    nav("/report")
  )
  const stops = [
    { time: "2:16 PM", place: "Gandhipuram", reached: true },
    { time: "2:26 PM", place: "Railway Station", reached: true },
    { time: "2:36 PM", place: "Govt Hospital", reached: true },
    { time: "2:46 PM", place: "Town Hall", reached: true },
    { time: "2:56 PM", place: "Ukkadam", reached: false },
    { time: "3:06 PM", place: "Kunniyamuthur", reached: false },
    { time: "3:16 PM", place: "Idaiyarpalayam", reached: false },
    { time: "3:36 PM", place: "Kovaipudur", reached: false },
  ];

  return (
	<div
    style={{
      height: "100vh", 
      display: "flex",
      alignItems: "center", 
      justifyContent: "center", 
      background: "#f5f5f5",
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#FFFFFF",
        width: "100%",
        maxWidth: 375, 
        height: "100%",
        maxHeight: 812, 
        margin: "0 auto",
        overflowY: "auto", 
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      {/* Top Section */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 10,
        }}
      >
        {/* Bus Image */}
        <img
          src={Bus2Tracking}
          style={{
            width: 325,
            height: "auto",
            marginTop: 20,
            marginBottom: 20,
            objectFit: "contain",
          }}
        />

        {/* Track your bus header */}
        <div
          style={{
            alignSelf: "stretch",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            background: "#DDE3EB",
            borderRadius: 12,
            margin: "0 15px 18px 15px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 8,
              marginLeft: 15,
            }}
          >
            <img
              src={Bell2}
              style={{
                width: 30,
                height: 30,
                objectFit: "fill",
              }}
            />
            <div
              style={{
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                padding: 10,
              }}
            >
              <span
                style={{
                  color: "#313131",
                  fontSize: 14,
                  fontWeight: "bold",
                }}
              >
                {"Track your Bus"}
              </span>
              <span
                style={{
                  color: "#5B5B5B",
                  fontSize: 11,
                }}
              >
                {"2 mins ago"}
              </span>
            </div>
          </div>

          {/* Dynamic Timeline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10, 
              margin: "10px 25px 20px 25px",
            }}
          >
            {stops.map((stop, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {/* Time */}
                <div
                  style={{
                    width: 60,
                    textAlign: "right",
                    marginRight: 10,
                  }}
                >
                  <span
                    style={{
                      color: "#323232",
                      fontSize: 10,
                      fontWeight: "bold",
                    }}
                  >
                    {stop.time}
                  </span>
                </div>

                {/* Circle + line */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: stop.reached ? "#007BFF" : "#CCC",
                    }}
                  ></div>

                  {index < stops.length - 1 && (
                    <div
                      style={{
                        width: 2,
                        flexGrow: 1,
                        backgroundColor: stops[index + 1].reached
                          ? "#007BFF"
                          : "#CCC",
                        minHeight: 25, 
                      }}
                    ></div>
                  )}
                </div>

                {/* Place */}
                <div style={{ marginLeft: 10 }}>
                  <span
                    style={{
                      color: "#393939",
                      fontSize: 12,
                    }}
                  >
                    {stop.place}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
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
};