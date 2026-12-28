import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router";
import Home from "./pages/Home";
import PopUp from "./components/ImagePopUp";
import "./App.css";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Loader from "./components/Loader";
import { openReveals } from "./lib/revealGate";
import { setLenis } from "./lib/lenis";
import ImagesPage from "./pages/ImagesPage"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import UserPage from "./pages/UserPage"

function App() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  // Intro loader on first entry (skipped for reduced-motion users)
  const [showLoader, setShowLoader] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const lenisRef = useRef(null);

  // Smooth scrolling (the image popup opts out with data-lenis-prevent)
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    lenisRef.current = lenis;
    setLenis(lenis);
    return () => { setLenis(null); lenis.destroy(); };
  }, []);

  // Page can't scroll while the loader is up
  useEffect(() => {
    if (!showLoader) {
      openReveals();
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
      return;
    }
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
  }, [showLoader]);

  return (
      <div className="bg-(--bg)">
        <Routes location={backgroundLocation || location}>
          <Route path="/" element={<Home />} />

          <Route path="/Login" element={<Login />} />
          <Route path="/Signup" element={<SignUp />} />
          <Route path="/User" element={<UserPage />} />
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

        {showLoader && <Loader onDone={() => setShowLoader(false)} />}

      </div>
  );
}

export default App;
