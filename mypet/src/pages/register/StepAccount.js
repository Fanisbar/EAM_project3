import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "./RegisterContext";
import "../../styles/StepAccount.css";

function StepAccount() {
  const navigate = useNavigate();
  const { state, dispatch } = useRegister();

  const [form, setForm] = useState({
    email: state.email || "",
    password: state.password || "",
    confirmPassword: state.confirmPassword || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleNext = () => {
    if (!form.email || !form.password || !form.confirmPassword) {
      return setError("Συμπληρώστε όλα τα πεδία.");
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return setError("Μη έγκυρο email.");
    }

    if (form.password.length < 8) {
      return setError("Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.");
    }

    if (form.password !== form.confirmPassword) {
      return setError("Οι κωδικοί δεν ταιριάζουν.");
    }

    dispatch({
      type: "SET_ACCOUNT",
      payload: form,
    });

    if (state.role === "owner") {
      navigate("/register/owner/details");
    }

    if (state.role === "vet") {
      navigate("/register/vet/details");
    }

  };

  const handleBack = () => {
    navigate("/register");
  };

  return (
    <div className="step-account">
      <h2 className="step-title">Στοιχεία λογαριασμού</h2>

      <label>
        Email *
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="example@mail.com"
        />
      </label>

      <label>
        Κωδικός *
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
      </label>

      <label>
        Επιβεβαίωση κωδικού *
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
        />
      </label>

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button className="back-btn" onClick={handleBack}>
          Πίσω
        </button>
        <button className="next-btn" onClick={handleNext}>
          Συνέχεια
        </button>
      </div>
    </div>
  );
}

export default StepAccount;
