import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ThemeProvider, CssBaseline, TableRow } from "@mui/material";
import theme from "./theme";

/*SCROLL UP*/
import ScrollToTop from "./components/common/ScrollToTop";
import ProtectedRoute from "./components/common/ProtectedRoute";

/* Public pages */
import Home from "./pages/Home";
import Report_Found from "./pages/pet_loss/ReportFound";
import Lost_Pet from "./pages/pet_loss/LostPet";
import Vet_Search from "./pages/owner/FindVet";
import All_Lost_Pets from "./pages/pet_loss/AllLostPets";
import Contact from "./pages/Contact";
import Login from "./pages/login/Login";
import Unauthorized from "./pages/Unauthorized";

/* About */
import Team from "./pages/about/Team";
import WhoWeAre from "./pages/about/WhoWeAre";
import Mission from "./pages/about/Mission";
import Partners from "./pages/about/Partners";

/* Footer */
import Footer from "./components/Footer";

/* Register */
import { RegisterProvider } from "./pages/register/RegisterContext";
import RegisterLayout from "./pages/register/RegisterLayout";
import StepRole from "./pages/register/StepRole";
import StepAccount from "./pages/register/StepAccount";
import StepDetailsOwner from "./pages/register/owner/StepDetails";
import StepDetailsVet from "./pages/register/vet/StepDetails";
import StepVerify from "./pages/register/StepVerify";
import StepSuccess from "./pages/register/StepSuccess";

/* Owner */
import OwnerLayout from "./components/OwnerLayout";
import OwnerReviews from "./pages/owner/OwnerReviews";
import OwnerHome from "./pages/owner/OwnerHome";
import OwnerHelp from "./pages/owner/OwnerHelp";
import OwnerProfile from "./pages/owner/OwnerProfile";
import OwnerEventReport from "./pages/owner/OwnerEventReport";
import OwnerHistory from "./pages/owner/OwnerHistory";
import OwnerPets from "./pages/owner/OwnerPets";
import FindVet from "./pages/owner/FindVet";
import OwnerAppointments from "./pages/owner/OwnerAppointments";
import BookAppointment from "./pages/owner/BookAppointment";

/* Vet */
import VetLayout from "./components/VetLayout";
import VetHome from "./pages/vet/VetHome";
import VetHelp from "./pages/vet/VetHelp";
import VetProfile from "./pages/vet/VetProfile";
import VetEventReport from "./pages/vet/VetEventReport";
import VetRegisterPet from "./pages/vet/VetRegisterPet";
import VetMedicalProcedure from "./pages/vet/VetMedicalProcedure";
import VetHistory from "./pages/vet/VetHistory";
import VetReviews from "./pages/vet/VetReviews";
import VetAppointments from "./pages/vet/VetAppointments";
import VetAvailability from "./pages/vet/VetAvailability";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />{" "}
      <Router>
        <ScrollToTop />
        <Routes>
          {/* ---------------- PUBLIC ---------------- */}
          <Route path="/" element={<Home />} />
          <Route path="/report_found" element={<Report_Found />} />
          <Route path="/lost_pet" element={<Lost_Pet />} />
          <Route path="/all_lost_pets" element={<All_Lost_Pets />} />
          <Route path="/vet_search" element={<Vet_Search />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="find_vets" element={<FindVet />} />
          <Route path="book_appointment" element={<BookAppointment />} />

          {/* ---------------- ABOUT ---------------- */}
          <Route path="/about/who" element={<WhoWeAre />} />
          <Route path="/about/mission" element={<Mission />} />
          <Route path="/about/team" element={<Team />} />
          <Route path="/about/partners" element={<Partners />} />

          {/* ---------------- REGISTER ---------------- */}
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

          {/* ---------------- OWNER ---------------- */}
          <Route path="/owner" element={<OwnerLayout />}>    {/* available without login */}
          <Route index element={<OwnerHome />} />            {/* available without login */}
          <Route element={<ProtectedRoute allowedRoles={["owner"]} />}>
              <Route path="profile" element={<OwnerProfile />} />
              <Route path="reports/new" element={<OwnerEventReport />} />
              <Route path="history" element={<OwnerHistory />} />
              <Route path="my_pets" element={<OwnerPets />} />
              <Route path="appointments" element={<OwnerAppointments />} />
              <Route path="reviews" element={<OwnerReviews />} />
              <Route />
              <Route path="find_vets" element={<FindVet />} />
              <Route
                path="find_vets/book_appointment"
                element={<BookAppointment />}
              />
              <Route path="help" element={<OwnerHelp />} />
            </Route>
          </Route>

          {/* ---------------- VET ---------------- */}
          <Route path="/vet" element={<VetLayout />}>        {/* available without login */}
          <Route index element={<VetHome />} />              {/* available without login */}
          <Route element={<ProtectedRoute allowedRoles={["vet"]} />}>
              <Route path="profile" element={<VetProfile />} />
              <Route path="help" element={<VetHelp />} />
              <Route path="reports" element={<VetEventReport />} />
              <Route path="register-pet" element={<VetRegisterPet />} />
              <Route path="procedures" element={<VetMedicalProcedure />} />
              <Route path="medical-records" element={<VetHistory />} />
              <Route path="reviews" element={<VetReviews />} />
              <Route path="appointments" element={<VetAppointments />} />
              <Route path="availability" element={<VetAvailability />} />
            </Route>
          </Route>

          {/* ---------------- FALLBACK ---------------- */}
          <Route
            path="*"
            element={<div style={{ padding: 40 }}>Σελίδα υπό κατασκευή</div>}
          />
        </Routes>

        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
