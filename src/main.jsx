import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AgencyLanding from "./pages/AgencyLanding";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import RGPD from "./pages/RGPD";
import './index.css'   // <-- important

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter basename="/renovys">
    <Routes>
      <Route path="/" element={<AgencyLanding />} />
      <Route path="/mentionslegales" element={<MentionsLegales />} />
      <Route path="/politiqueconfidentialite" element={<PolitiqueConfidentialite />} />
      <Route path="/rgpd" element={<RGPD />} />
    </Routes>
  </BrowserRouter>
);
