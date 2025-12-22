import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Found_Pet from "./pages/Found_pet";
import Vet_Search from "./pages/Vet_search";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/found_pet" element={<Found_Pet />} />
		<Route path="/vet_search" element={<Vet_Search />} />
      </Routes>
    </Router>
  );
}

export default App;
