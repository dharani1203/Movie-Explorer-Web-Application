import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import PrivateRoute from './Components/Privateroute/Privateroute';
import MovieDetails from './Pages/MovieDetails'
import ActorMovies from './Pages/ActorMovies/ActorMovies';
import Login from './Components/Login/Login';
import Signup from './Components/Signup/Signup';
import Navbar from "./UI.layouts/Navbar";
import Home from './Pages/Home';
import Footer from "./UI.layouts/Footer";
import HighRated from './Pages/HighRated';
import UpcomingData from './Pages/Upcoming'
import Trending from './Pages/Trending'
import Popular from './Pages/Popular'
import NotFound from './Pages/NotFound/NotFound';
import axios from 'axios'


import './App.css'

const App = () => {

  const location = useLocation();
  // check login token
  const isLoggedIn = localStorage.getItem("accessToken");

  // hide Navbar/Footer pages
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/signup";

  return (
    <div className='App'>
      {/* <BrowserRouter> */}
      {
        !hideLayout && isLoggedIn &&
        <Navbar />
      }
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path='/' element={< Login />} />
        <Route path='/signup' element={< Signup />} />
        <Route element={<PrivateRoute />}>
          <Route path='/home' element={< Home />} />
          <Route path='/popular' element={< Popular />} />
          <Route path='/top-rated' element={<HighRated/>} />
          <Route path='/upcoming' element={< UpcomingData />} />
          <Route path='/trending' element={< Trending />} />
          <Route path='/moviedetails/:id' element={< MovieDetails />}/>
          <Route path="/actor/:actorId" element={<ActorMovies />} />
        </Route>

      </Routes>
      {
        !hideLayout && isLoggedIn &&
        <Footer />
      }
      {/* </BrowserRouter> */}
    </div>
  )
}

export default App