import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "../RegisterContext";
import "../../../styles/StepDetails_owner.css";

function StepDetails() {
  const navigate = useNavigate();
  const { state, dispatch } = useRegister();

  const [form, setForm] = useState({
    firstName: state.firstName || "",
    lastName: state.lastName || "",
    phone: state.phone || "",
    afm: state.afm || "",
    address: state.address || "",
    city: state.city || "",
    country: state.country || "",
    zip: state.zip || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validate = () => {
    if (!form.firstName || !form.lastName || !form.phone || !form.afm) {
      return "Συμπληρώστε τα υποχρεωτικά πεδία.";
    }
    if (!/^\+?\d{9,15}$/.test(form.phone)) {
      return "Μη έγκυρο τηλέφωνο.";
    }
    if (form.afm && !/^\d{9}$/.test(form.afm)) {
      return "Το ΑΦΜ πρέπει να έχει 9 ψηφία.";
    }
    return "";
  };

  const handleNext = () => {
    const err = validate();
    if (err) return setError(err);

    dispatch({
      type: "SET_OWNER_DETAILS",
      payload: form,
    });

    navigate("/register/verify");
  };

  const handleBack = () => {
    navigate("/register/account");
  };

  return (
    <div className="step-details">
      <h2 className="step-title">Προσωπικά στοιχεία</h2>

      <div className="two-cols">
        <label>
          Όνομα *
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
          />
        </label>

        <label>
          Επίθετο *
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="two-cols">
        <label>
          Τηλέφωνο *
          <input
            name="phone"
            placeholder="+3069..."
            value={form.phone}
            onChange={handleChange}
          />
        </label>

        <label>
          ΑΦΜ *
          <input
            name="afm"
            value={form.afm}
            onChange={handleChange}
          />
        </label>
      </div>

      <label>
        Διεύθυνση
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
        />
      </label>

      <div className="two-cols">
        <label>
          Πόλη
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
          />
        </label>

        <label>
          Χώρα
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
          />
        </label>
      </div>

      <label>
        Τ.Κ.
        <input
          name="zip"
          value={form.zip}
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

export default StepDetails;
