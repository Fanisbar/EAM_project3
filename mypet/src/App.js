import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Report_Found from "./pages/pet_loss/ReportFound";
import Lost_Pet from "./pages/pet_loss/LostPet";
import Vet_Search from "./pages/owner/VetSearch";
import All_Lost_Pets from "./pages/pet_loss/AllLostPets";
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

import OwnerLayout from "./components/OwnerLayout";
import OwnerHome from "./pages/owner/OwnerHome";

import VetLayout from "./components/VetLayout";
import VetHome from "./pages/vet/VetHome";

import OwnerHelp from "./pages/owner/OwnerHelp";
import VetHelp from "./pages/vet/VetHelp";

import Team from "./pages/Team";
import WhoWeAre from "./pages/WhoWeAre";
import Mission from "./pages/Mission";
import Partners from "./pages/Partners";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/report_found" element={<Report_Found />} />
        <Route path="/lost_pet" element={<Lost_Pet />} />
        <Route path="/all_lost_pets" element={<All_Lost_Pets />} />
        <Route path="/vet_search" element={<Vet_Search />} />
        <Route path="/about/who" element={<WhoWeAre />} />
        <Route path="/about/mission" element={<Mission />} />
        <Route path="/about/team" element={<Team />} />
        <Route path="/about/partners" element={<Partners />} />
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

        <Route path="/owner" element={<OwnerLayout />}>
          {/* <Route path="pets" element={<Pets />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="vets" element={<Vets />} />
          <Route path="reports" element={<Reports />} />
          <Route path="history" element={<History />} />
          <Route path="reviews" element={<Reviews />} /> */}
        </Route>

        <Route path="/owner" element={<OwnerLayout />}>
          <Route index element={<OwnerHome />} />
        </Route>
        <Route path="/vet" element={<VetLayout />}>
          <Route index element={<VetHome />} />
        </Route>

        <Route path="/owner/help" element={<OwnerHelp />} />
        <Route path="/vet/help" element={<VetHelp />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
