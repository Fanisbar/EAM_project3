import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import "../../styles/RegisterLayout.css";
import PreLoginHeader from "../../components/PreLoginHeader.js";

function RegisterLayout() {
  const location = useLocation();

  const getCurrentStep = () => {
    const path = location.pathname;

    if (path === "/register") return 1;
    if (path.includes("/register/account")) return 2;
    if (
      path.includes("/register/owner/details") ||
      path.includes("/register/vet/details")
    )
      return 3;
    if (path.includes("/register/verify")) return 4;
    if (path.includes("/register/success")) return 5;

    return 1;
  };

  const currentStep = getCurrentStep();

  const steps = [
    { id: 1, label: "Ιδιότητα" },
    { id: 2, label: "Λογαριασμός" },
    { id: 3, label: "Στοιχεία" },
    { id: 4, label: "Επιβεβαίωση" },
    { id: 5, label: "Ολοκλήρωση" },
  ];

  return (
    <div className="register-layout">
      <PreLoginHeader />
      {/* Progress bar */}
      <div className="register-progress">
        {steps.map((step) => {
          let status = "upcoming";

          if (step.id < currentStep) status = "completed";
          if (step.id === currentStep) status = "current";

          return (
            <div key={step.id} className={`progress-step ${status}`}>
              <div className="step-circle">{step.id}</div>
              <div className="step-label">{step.label}</div>
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="register-content">
        <Outlet />
      </div>
    </div>
  );
}

export default RegisterLayout;
