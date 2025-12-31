import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "./RegisterContext";
import "../../styles/StepVerify.css";

function StepVerify() {
  const navigate = useNavigate();
  const { state, dispatch } = useRegister();
  const [resent, setResent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleResend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 3000);
  };

  const handleContinue = async () => {
    setLoading(true);
    setError("");

    try {
      let payload;

      if (state.role === "owner") {
        payload = {
          role: "owner",
          email: state.account.email.trim().toLowerCase(),
          password: state.account.password,
          ...state.owner,
        };
      }

      if (state.role === "vet") {
        payload = {
          role: "vet",
          email: state.account.email.trim().toLowerCase(),
          password: state.account.password,
          ...state.vet,
        };
      }

      // Safety check
      if (!payload) {
        throw new Error("Λείπουν στοιχεία εγγραφής");
      }

      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Αποτυχία εγγραφής");
      }

      const savedUser = await res.json();

      // Auto-login
      localStorage.setItem("user", JSON.stringify(savedUser));

      // Reset register state
      dispatch({ type: "RESET_REGISTER" });

      // Redirect by role
      navigate(savedUser.role === "owner" ? "/owner" : "/vet");
    } catch (err) {
      console.error(err);
      setError("Κάτι πήγε στραβά. Προσπαθήστε ξανά.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (state.role === "owner") {
      navigate("/register/owner/details");
    }
    if (state.role === "vet") {
      navigate("/register/vet/details");
    }
  };

  return (
    <div className="step-verify">
      <h2 className="step-title">Επιβεβαίωση email</h2>

      <p className="verify-text">
        Έχουμε στείλει email επιβεβαίωσης στη διεύθυνση:
        <br />
        <strong>{state.account.email}</strong>
      </p>

      <p className="verify-subtext">
        Παρακαλούμε ελέγξτε τα εισερχόμενά σας και ακολουθήστε τον σύνδεσμο
        επιβεβαίωσης.
      </p>

      <button className="resend-btn" onClick={handleResend}>
        Επαναποστολή email
      </button>

      {resent && <div className="resent-msg">Το email στάλθηκε ξανά ✔</div>}

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button className="back-btn" onClick={handleBack}>
          Πίσω
        </button>
        <button
          className="next-btn"
          onClick={handleContinue}
          disabled={loading}
          >
          {loading ? "Παρακαλώ περιμένετε..." : "Συνέχεια"}
        </button>
      </div>

      {/*  Test bypass (still works) */}
      <button
        className="test-btn"
        onClick={handleContinue}
        disabled={loading}
      >
        TEST: Επιβεβαίωση χωρίς email
      </button>
    </div>
  );
}

export default StepVerify;
