import React from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "../RegisterContext";
import "../../../styles/StepRole.css";

function StepRole() {
  const navigate = useNavigate();
  const { dispatch } = useRegister();

  const handleOwner = () => {
    dispatch({ type: "SET_ROLE", payload: "owner" });
    navigate("/register/account");
  };

  const handleVet = () => {
    dispatch({ type: "SET_ROLE", payload: "vet" });
    navigate("/register/account");
  };

  return (
    <div className="step-role">
      <h2 className="step-role-title">Επιλέξτε την ιδιότητά σας</h2>

      <div className="role-buttons">
        <button className="role-btn primary" onClick={handleOwner}>
          Ιδιοκτήτης
        </button>

        <button className="role-btn" onClick={handleVet}>
          Κτηνίατρος
        </button>
      </div>

      <div className="login-link">
        Έχετε ήδη λογαριασμό;{" "}
        <span onClick={() => navigate("/login")}>Συνδεθείτε</span>
      </div>
    </div>
  );
}

export default StepRole;
