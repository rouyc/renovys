import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AgencyLanding from "./pages/AgencyLanding";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import RGPD from "./pages/RGPD";

export default function App() {
  return (
    <Router basename="/renovys"> {/* Remplace "renovys" par le nom de ton repo GitLab Pages */}
      <Routes>
        <Route path="/" element={<AgencyLanding />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
        <Route path="/rgpd" element={<RGPD />} />
      </Routes>
    </Router>
  );
}
