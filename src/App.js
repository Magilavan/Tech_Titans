// src/App.js
import React from "react";
import Login from "./Components/Login";
import Signup from "./Components/signup";
import Occupancy from "./Components/Occupancy";
import Tracking from "./Components/Tracking";
import Scheduling from "./Components/Scheduling";
import Home from "./Components/Home";
import TrackYourBus from "./Components/TrackYourBus";
import NearByStops from "./Components/NearByStops";
import TrackPage from "./Components/TrackPage";
import Router from "./Components/Router";
import BusTracking1 from "./Components/Tracking";
import BusTracking from "./Components/TrackYourBus";
import ReportIssue from "./Components/ReportIssue";
import BusSchedule from "./Components/BusScheduling2";
import Bus from "./Components/Bus";
import "./mobile.css";

function App() {
  return (
    <div className="mobile-app">
      <Router/>
    </div>
  );
}

export default App;
