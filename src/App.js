import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import AboutSection from "./components/AboutSection";
import TeamSection from "./components/TeamSection";
import EventsSection from "./components/EventsSection";
import Footer from "./components/Footer";
import OpenSourceTeam from "./components/OpenSourceTeam";
import AndroidTeamSection from "./components/AndroidTeamsection";
import DesignTeamSection from "./components/DesignTeamsection";
import MachineLearningTeam from"./components/MachinelearningTeam";
import PRTeamSection from "./components/PRTeamSection";
import DataTeamsection from"./components/DataTeamsection";
import Eventgallery from"./components/Eventgallery";
import "./Style.css";
function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <div className="gdg-pattern" aria-hidden="true"></div>
      <Navbar />

      <Routes>
        {/* 🏠 Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroBanner />
              <AboutSection />
              <TeamSection />
              <EventsSection />
              <Footer />
            </>
          }
        />

        {/* 👥 Subteam Pages */}
        <Route path='/teams'>
        <Route path="opensource" element={<OpenSourceTeam />} />
        <Route path="androidteam" element={<AndroidTeamSection />} />
        <Route path="designteam" element={<DesignTeamSection />} />
        <Route path="machinelearningteam" element={<MachineLearningTeam/>} />
        <Route path="prteam" element={<PRTeamSection/>} />
        <Route path="datateam" element={<DataTeamsection/>} />
        <Route path="eventgallery" element={<Eventgallery/>} />
        <Route path="aboutsection" element={<AboutSection/>} />
         </Route>
      </Routes>
    </>
  ); 
}

export default App;
