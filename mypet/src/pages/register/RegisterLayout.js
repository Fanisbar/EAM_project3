import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import RegisterSteps from "./RegisterSteps";
import "../../styles/RegisterLayout.css";

function RegisterLayout({ currentStep }) {
  const navigate = useNavigate();

  return (
    <div className="register-container">
      {/* Top bar */}
      <div className="register-top">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Επιστροφή
        </button>

        <div className="breadcrumbs">
          <span>Αρχική</span> &gt; <span>Εγγραφή</span>
        </div>
      </div>

      {/* Title */}
      <h1 className="register-title">Δημιουργία Λογαριασμού</h1>

      {/* Steps */}
      <RegisterSteps currentStep={currentStep} />

      {/* Step content */}
      <div className="register-content">
        <Outlet />
      </div>
    </div>
  );
}

export default RegisterLayout;
