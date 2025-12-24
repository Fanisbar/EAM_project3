import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "../RegisterContext";
import "../../../styles/StepDetails_vet.css";

function StepDetailsVet() {
  const navigate = useNavigate();
  const { state, dispatch } = useRegister();

  const [form, setForm] = useState({
    firstName: state.vet.firstName,
    lastName: state.vet.lastName,
    personalPhone: state.vet.personalPhone,
    afm: state.vet.afm,

    clinicAddress: state.vet.clinicAddress,
    clinicCity: state.vet.clinicCity,
    clinicCountry: state.vet.clinicCountry,
    clinicZip: state.vet.clinicZip,

    workPhone: state.vet.workPhone,
    experienceYears: state.vet.experienceYears,

    licenseFile: state.vet.licenseFile,
    signFile: state.vet.signFile,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleNext = () => {
    dispatch({
      type: "SET_VET_DETAILS",
      payload: form,
    });

    navigate("/register/verify");
  };

  const handleBack = () => {
    navigate("/register/account");
  };

  return (
    <div className="step-details">
      <h2 className="step-title">Στοιχεία Κτηνιάτρου</h2>

      {/* Προσωπικά στοιχεία */}
      <section className="form-section">
        <h3>Προσωπικά στοιχεία</h3>

        <div className="two-cols">
          <label>
            Όνομα
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
          </label>

          <label>
            Επίθετο
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="two-cols">
          <label>
            Προσωπικό τηλέφωνο
            <input
              name="personalPhone"
              value={form.personalPhone}
              onChange={handleChange}
            />
          </label>

          <label>
            ΑΦΜ
            <input
              name="afm"
              value={form.afm}
              onChange={handleChange}
            />
          </label>
        </div>
      </section>

      {/* Διεύθυνση ιατρείου */}
      <section className="form-section">
        <h3>Διεύθυνση ιατρείου</h3>

        <label>
          Οδός & αριθμός
          <input
            name="clinicAddress"
            value={form.clinicAddress}
            onChange={handleChange}
          />
        </label>

        <div className="two-cols">
          <label>
            Πόλη
            <input
              name="clinicCity"
              value={form.clinicCity}
              onChange={handleChange}
            />
          </label>

          <label>
            Χώρα
            <input
              name="clinicCountry"
              value={form.clinicCountry}
              onChange={handleChange}
            />
          </label>
        </div>

        <label>
          Τ.Κ.
          <input
            name="clinicZip"
            value={form.clinicZip}
            onChange={handleChange}
          />
        </label>
      </section>

      {/* Επαγγελματικά στοιχεία */}
      <section className="form-section">
        <h3>Επαγγελματικά στοιχεία</h3>

        <div className="two-cols">
          <label>
            Επαγγελματικό τηλέφωνο
            <input
              name="workPhone"
              value={form.workPhone}
              onChange={handleChange}
            />
          </label>

          <label>
            Προϋπηρεσία (έτη)
            <input
              name="experienceYears"
              value={form.experienceYears}
              onChange={handleChange}
            />
          </label>
        </div>
      </section>

      {/* Έγγραφα */}
      <section className="form-section">
        <h3>Έγγραφα</h3>

        <label className="file-label">
          Άδεια άσκησης επαγγέλματος
          <input
            type="file"
            name="licenseFile"
            onChange={handleChange}
          />
        </label>

        <label className="file-label">
          Φωτογραφία ταμπέλας ιατρείου
          <input
            type="file"
            name="signFile"
            onChange={handleChange}
          />
        </label>
      </section>

      {/* Actions */}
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

export default StepDetailsVet;
