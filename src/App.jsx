import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AgencyLanding from "./pages/AgencyLanding.jsx";
import MentionsLegales from "./pages/MentionsLegales.jsx";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite.jsx";
import RGPD from "./pages/RGPD.jsx";

function App() {
  return (
    <Router basename="/renovys"> 
      {/* ⚡ basename obligatoire pour GitLab Pages */}
      <Routes>
        <Route path="/" element={<AgencyLanding />} />
        <Route path="mentions-legales" element={<MentionsLegales />} />
        <Route path="politique-confidentialite" element={<PolitiqueConfidentialite />} />
        <Route path="rgpd" element={<RGPD />} />
      </Routes>
    </Router>
  );
}

export default App;
