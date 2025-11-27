import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './signup'
import LoginPage from './Login'
import Home from './Home'
import SeatOccupancy from './Occupancy'
import BusScheduling from './Scheduling'
import BusReporting from './Reporting'
import BusTracking from './TrackYourBus'
import BusTracking2 from './NearByStops'
import TrackPage from './TrackPage'
import BusTracking1 from './Tracking'
import ReportIssue from './ReportIssue'
import BusSchedule from './BusScheduling2'
import Bus from './Bus'

const Router = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LoginPage/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/occupancy' element={<SeatOccupancy/>}></Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/scheduling' element={<BusScheduling/>}></Route>
        <Route path='/reporting' element={<BusReporting/>}></Route>
        <Route path='/map' element={<BusTracking/>}></Route>
        <Route path='/tracking' element={<BusTracking1/>}></Route>
        <Route path='/near' element={<BusTracking2/>}></Route>
        <Route path='/trackPage' element={<TrackPage/>}></Route>
        <Route path='/report' element={<ReportIssue/>}></Route>
        <Route path='/busSchedule' element={<BusSchedule/>}></Route>
        <Route path='/busTime' element={<Bus/>}></Route>
      </Routes>
    </div>
  )
}

export default Router