import React from "react";
import { Routes, Route } from "react-router-dom";
import AgencyLanding from "./pages/AgencyLanding";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import RGPD from "./pages/RGPD";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AgencyLanding />} />
      <Route path="/MentionsLegales" element={<MentionsLegales />} />
      <Route path="/PolitiqueConfidentialite" element={<PolitiqueConfidentialite />} />
      <Route path="/RGPD" element={<RGPD />} />
    </Routes>
  );
}
