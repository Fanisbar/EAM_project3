import React from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "./RegisterContext";
import "../../styles/StepSuccess.css";

function StepSuccess() {
  const navigate = useNavigate();
  const { dispatch } = useRegister();

  const handleLogin = () => {
    dispatch({ type: "RESET_REGISTER" });
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (user) {
      if (user.id) {
        localStorage.setItem("userId", user.id);
      }

      if (user.role === "owner") {
        navigate("/owner");
      }
      else if (user.role === "vet") {
        navigate("/vet");
      }
      else {
        navigate("/login");
      }
    }
    else {
      navigate("/login");
    }
  };
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : { role: "user" };
  return (
    <div className="step-success">
      <div className="success-icon">✓</div>

      <h2 className="success-title">
        Το email σας επιβεβαιώθηκε επιτυχώς
      </h2>

      <p className="success-text">
        Ο λογαριασμός σας δημιουργήθηκε με επιτυχία.
        Μπορείτε πλέον να συνδεθείτε ως {user.role === "owner" ? "ιδιοκτήτης" : "κτηνίατρος"}.
      </p>

      <button className="login-btn" onClick={handleLogin}>
        Είσοδος
      </button>
    </div>
  );
}

export default StepSuccess;
