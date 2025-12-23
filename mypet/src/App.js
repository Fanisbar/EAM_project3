import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Found_Pet from "./pages/Found_pet";
import Vet_Search from "./pages/Vet_search";
import Footer from "./components/Footer"; 

function App() {
  return (
    <Router>
      {/* Main content */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/found_pet" element={<Found_Pet />} />
        <Route path="/vet_search" element={<Vet_Search />} />
      </Routes>

      {/* Footer always visible */}
      <Footer />
    </Router>
  );
}

export default App;
