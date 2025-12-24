import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Found_Pet from "./pages/Found_pet";
import Vet_Search from "./pages/Vet_search";
import Footer from "./components/Footer";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";

import { RegisterProvider } from "./pages/register/RegisterContext";
import RegisterLayout from "./pages/register/RegisterLayout";

import StepRole from "./pages/register/owner/StepRole";
import StepAccount from "./pages/register/owner/StepAccount";
import StepDetails from "./pages/register/owner/StepDetails";
import StepVerify from "./pages/register/owner/StepVerify";
import StepSuccess from "./pages/register/owner/StepSuccess";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/found_pet" element={<Found_Pet />} />
        <Route path="/vet_search" element={<Vet_Search />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />

        {/* Register flow */}
        <Route
          path="/register"
          element={
            <RegisterProvider>
              <RegisterLayout />
            </RegisterProvider>
          }
        >
          <Route index element={<StepRole />} />
          <Route path="owner/account" element={<StepAccount />} />
          <Route path="owner/details" element={<StepDetails />} />
          <Route path="owner/verify" element={<StepVerify />} />
          <Route path="owner/success" element={<StepSuccess />} />
        </Route>

        {/* Fallback */}
        <Route
          path="*"
          element={<div style={{ padding: 40 }}>Σελίδα υπό κατασκευή</div>}
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
