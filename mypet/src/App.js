import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Found_Pet from "./pages/Found_pet";
import Vet_Search from "./pages/Vet_search";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

import { RegisterProvider } from "./pages/register/RegisterContext";
import RegisterLayout from "./pages/register/RegisterLayout";

import StepRole from "./pages/register/owner/StepRole";
import StepAccount from "./pages/register/StepAccount";
import StepVerify from "./pages/register/StepVerify";
import StepSuccess from "./pages/register/StepSuccess";

import StepDetailsOwner from "./pages/register/owner/StepDetails";
import StepDetailsVet from "./pages/register/vet/StepDetails";

import Login from "./pages/login/Login";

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
          <Route path="account" element={<StepAccount />} />
          <Route path="owner/details" element={<StepDetailsOwner />} />
          <Route path="vet/details" element={<StepDetailsVet />} />
          <Route path="verify" element={<StepVerify />} />
          <Route path="success" element={<StepSuccess />} />
        </Route>

        {/* Fallback */}
        <Route
          path="*"
          element={<div style={{ padding: 40 }}>Σελίδα υπό κατασκευή</div>}
        />
        <Route path="/login" element={<Login />} />

      </Routes>

      <Footer />

    </Router>
  );
}

export default App;
