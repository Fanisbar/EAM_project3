import React from "react";

const steps = [
  "Επιλογή ιδιότητας",
  "Εισαγωγή email",
  "Στοιχεία χρήστη",
  "Επιβεβαίωση",
];

function RegisterSteps({ currentStep }) {
  return (
    <div className="register-steps">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCompleted = currentStep > stepNumber;
        const isActive = currentStep === stepNumber;

        return (
          <div key={label} className="step">
            <div
              className={`step-circle ${
                isCompleted ? "completed" : isActive ? "active" : ""
              }`}
            >
              {isCompleted ? "✓" : stepNumber}
            </div>
            <span className="step-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default RegisterSteps;
