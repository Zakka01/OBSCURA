import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import Home from "./Pages/Home";
import PopUp from "./Components/imagePopUp";
import "./App.css";
import ImagesPage from "./Pages/ImagesPage"
import Login from "./Pages/Login"
import Signup from "./Pages/Signup"

function App() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
      <div className="bg-(--bg)">
        <Routes location={backgroundLocation || location}>
          <Route path="/" element={<Home />} />

          <Route path="/Login" element={<Login />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Images/:imageSlug"element={<PopUp />} />

          <Route path="/Images/Wallpapers" element={<ImagesPage type={"wallpapers"} />} />
          <Route path="/Images/street-photography" element={<ImagesPage type={"street photography"}/>} />
          <Route path="/Images/textures" element={<ImagesPage type={"textures"} />} />

        </Routes>

        {backgroundLocation && (
          <Routes>
            <Route path="/Images/:imageSlug"element={<PopUp image={location.state.image}/>} />
          </Routes>
        )}

      </div>
  );
}

export default App;
