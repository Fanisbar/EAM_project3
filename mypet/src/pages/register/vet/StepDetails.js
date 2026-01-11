import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "../RegisterContext";

import "../../../styles/StepDetails_vet.css";

const availableSpecialties = [
  "Παθολόγος",
  "Χειρουργός",
  "Δερματολόγος",
  "Οφθαλμίατρος",
  "Καρδιολόγος",
  "Οδοντίατρος",
  "Ορθοπεδικός",
  "Ακτινολόγος",
  "Γενικός Κτηνίατρος",
];

const countries = [
  "Ελλάδα",
  "Κύπρος",
  "Αλβανία",
  "Βουλγαρία",
  "Γερμανία",
  "Ηνωμένο Βασίλειο",
  "Γαλλία",
  "Ιταλία",
  "Ισπανία",
  "Ολλανδία",
  "Βέλγιο",
  "Ελβετία",
  "ΗΠΑ",
  "Καναδάς",
  "Αυστραλία",
];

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
    clinicCountry: state.vet.clinicCountry || "Ελλάδα",
    clinicZip: state.vet.clinicZip,

    workPhone: state.vet.workPhone,
    experienceYears: state.vet.experienceYears,

    specialties: state.vet.specialties || [],
    bio: state.vet.bio || "",
    isVisible: state.vet.isVisible !== undefined ? state.vet.isVisible : true,
    image: state.vet.image,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox" && name !== "isVisible"
          ? checked
          : files
          ? files[0]
          : type === "checkbox"
          ? checked
          : value,
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSpecialtyChange = (spec) => {
    setForm((prev) => {
      const exists = prev.specialties.includes(spec);
      let updated;
      if (exists) {
        updated = prev.specialties.filter((s) => s !== spec);
      } else {
        updated = [...prev.specialties, spec];
      }

      if (updated.length > 0 && errors.specialties) {
        setErrors((prev) => ({ ...prev, specialties: null }));
      }

      return { ...prev, specialties: updated };
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.firstName.trim())
      newErrors.firstName = "Το όνομα είναι υποχρεωτικό";
    if (!form.lastName.trim())
      newErrors.lastName = "Το επώνυμο είναι υποχρεωτικό";
    if (!form.personalPhone.trim())
      newErrors.personalPhone = "Το τηλέφωνο είναι υποχρεωτικό";
    if (!form.afm.trim()) newErrors.afm = "Το ΑΦΜ είναι υποχρεωτικό";

    if (!form.clinicAddress.trim())
      newErrors.clinicAddress = "Η διεύθυνση είναι υποχρεωτική";
    if (!form.clinicCity.trim())
      newErrors.clinicCity = "Η πόλη είναι υποχρεωτική";
    if (!form.clinicCountry)
      newErrors.clinicCountry = "Η χώρα είναι υποχρεωτική";
    if (!form.clinicZip.trim())
      newErrors.clinicZip = "Ο Τ.Κ. είναι υποχρεωτικός";

    if (!form.workPhone.trim())
      newErrors.workPhone = "Το επαγγελματικό τηλέφωνο είναι υποχρεωτικό";

    // Validation για Προϋπηρεσία
    if (
      form.experienceYears === "" ||
      form.experienceYears === null ||
      form.experienceYears === undefined
    ) {
      newErrors.experienceYears = "Η προϋπηρεσία είναι υποχρεωτική";
    } else if (Number(form.experienceYears) < 0) {
      newErrors.experienceYears = "Η προϋπηρεσία δεν μπορεί να είναι αρνητική";
    }

    if (form.specialties.length === 0)
      newErrors.specialties = "Επιλέξτε τουλάχιστον μία ειδικότητα";
    if (!form.bio.trim()) newErrors.bio = "Η λεζάντα είναι υποχρεωτική";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) {
      window.scrollTo(0, 0);
      return;
    }

    dispatch({
      type: "SET_VET_DETAILS",
      payload: form,
    });

    navigate("/register/verify");
  };

  const handleBack = () => {
    navigate("/register/account");
  };

  const errorInputStyle = {
    borderColor: "#d32f2f",
    backgroundColor: "#fff8f8",
  };
  const errorTextStyle = {
    color: "#d32f2f",
    fontSize: "0.85rem",
    marginTop: "4px",
    display: "block",
  };

  return (
    <div className="step-details">
      <h2 className="step-title">Στοιχεία Κτηνιάτρου</h2>

      {/* Προσωπικά στοιχεία */}
      <section className="form-section">
        <h3>Προσωπικά στοιχεία</h3>

        <div className="two-cols">
          <label>
            Όνομα *
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              style={errors.firstName ? errorInputStyle : {}}
            />
            {errors.firstName && (
              <span style={errorTextStyle}>{errors.firstName}</span>
            )}
          </label>

          <label>
            Επίθετο *
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              style={errors.lastName ? errorInputStyle : {}}
            />
            {errors.lastName && (
              <span style={errorTextStyle}>{errors.lastName}</span>
            )}
          </label>
        </div>

        <div className="two-cols">
          <label>
            Προσωπικό τηλέφωνο *
            <input
              name="personalPhone"
              value={form.personalPhone}
              onChange={handleChange}
              style={errors.personalPhone ? errorInputStyle : {}}
            />
            {errors.personalPhone && (
              <span style={errorTextStyle}>{errors.personalPhone}</span>
            )}
          </label>

          <label>
            ΑΦΜ *
            <input
              name="afm"
              value={form.afm}
              onChange={handleChange}
              style={errors.afm ? errorInputStyle : {}}
            />
            {errors.afm && <span style={errorTextStyle}>{errors.afm}</span>}
          </label>
        </div>

        <label className="file-label" style={{ marginTop: "1rem" }}>
          Φωτογραφία Προφίλ
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
          />
        </label>
      </section>

      {/* Διεύθυνση ιατρείου */}
      <section className="form-section">
        <h3>Διεύθυνση ιατρείου</h3>

        <label>
          Οδός & αριθμός *
          <input
            name="clinicAddress"
            value={form.clinicAddress}
            onChange={handleChange}
            style={errors.clinicAddress ? errorInputStyle : {}}
          />
          {errors.clinicAddress && (
            <span style={errorTextStyle}>{errors.clinicAddress}</span>
          )}
        </label>

        <div className="two-cols" style={{ alignItems: "flex-start" }}>
          <label style={{ width: "100%" }}>
            Πόλη *
            <input
              name="clinicCity"
              value={form.clinicCity}
              onChange={handleChange}
              style={errors.clinicCity ? errorInputStyle : {}}
            />
            {errors.clinicCity && (
              <span style={errorTextStyle}>{errors.clinicCity}</span>
            )}
          </label>

          <label>
            Χώρα *
            <select
              className="small-select"
              name="clinicCountry"
              value={form.clinicCountry}
              onChange={(e) => {
                setForm({ ...form, clinicCountry: e.target.value });
                if (errors.clinicCountry) {
                  setErrors((prev) => ({ ...prev, clinicCountry: null }));
                }
              }}
              style={errors.clinicCountry ? errorInputStyle : {}}
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.clinicCountry && (
              <span style={errorTextStyle}>{errors.clinicCountry}</span>
            )}
          </label>
        </div>

        <label>
          Τ.Κ. *
          <input
            name="clinicZip"
            value={form.clinicZip}
            onChange={handleChange}
            style={errors.clinicZip ? errorInputStyle : {}}
          />
          {errors.clinicZip && (
            <span style={errorTextStyle}>{errors.clinicZip}</span>
          )}
        </label>
      </section>

      {/* Επαγγελματικά στοιχεία */}
      <section className="form-section">
        <h3>Επαγγελματικά στοιχεία</h3>

        <div className="two-cols">
          <label>
            Επαγγελματικό τηλέφωνο *
            <input
              name="workPhone"
              value={form.workPhone}
              onChange={handleChange}
              style={errors.workPhone ? errorInputStyle : {}}
            />
            {errors.workPhone && (
              <span style={errorTextStyle}>{errors.workPhone}</span>
            )}
          </label>

          <label>
            Προϋπηρεσία (έτη) *
            <input
              name="experienceYears"
              type="number"
              min="0"
              value={form.experienceYears}
              onChange={handleChange}
              style={errors.experienceYears ? errorInputStyle : {}}
            />
            {errors.experienceYears && (
              <span style={errorTextStyle}>{errors.experienceYears}</span>
            )}
          </label>
        </div>

        {/* Ειδικότητες */}
        <div style={{ marginTop: "1.5rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
              color: errors.specialties ? "#d32f2f" : "inherit",
            }}
          >
            Ειδικότητες (επιλέξτε όσες ισχύουν) *
          </label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              border: `1px solid ${errors.specialties ? "#d32f2f" : "#ddd"}`,
              padding: "10px",
              borderRadius: "4px",
              background: errors.specialties ? "#fff8f8" : "#f9f9f9",
            }}
          >
            {availableSpecialties.map((spec) => (
              <label
                key={spec}
                style={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                }}
              >
                <input
                  type="checkbox"
                  checked={form.specialties.includes(spec)}
                  onChange={() => handleSpecialtyChange(spec)}
                  style={{ marginRight: "8px", width: "auto" }}
                />
                {spec}
              </label>
            ))}
          </div>
          {errors.specialties && (
            <span style={errorTextStyle}>{errors.specialties}</span>
          )}
        </div>

        {/* Λεζάντα */}
        <label style={{ marginTop: "1.5rem", display: "block" }}>
          <span
            style={{
              fontWeight: "bold",
              color: errors.bio ? "#d32f2f" : "inherit",
            }}
          >
            Λεζάντα / Σύντομο Βιογραφικό *
          </span>
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            rows="4"
            placeholder="Γράψτε λίγα λόγια για εσάς και το ιατρείο σας..."
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "4px",
              border: `1px solid ${errors.bio ? "#d32f2f" : "#ccc"}`,
              backgroundColor: errors.bio ? "#fff8f8" : "white",
              marginTop: "5px",
              fontFamily: "inherit",
              resize: "vertical",
            }}
          />
          {errors.bio && <span style={errorTextStyle}>{errors.bio}</span>}
        </label>

        {/* Checkbox Εμφάνισης */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px",
            background: "#e3f2fd",
            borderRadius: "4px",
          }}
        >
          <input
            type="checkbox"
            name="isVisible"
            id="isVisible"
            checked={form.isVisible}
            onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
            style={{ width: "20px", height: "20px", cursor: "pointer" }}
          />
          <label
            htmlFor="isVisible"
            style={{
              margin: 0,
              fontWeight: "bold",
              cursor: "pointer",
              color: "#1565c0",
            }}
          >
            Επιθυμώ να εμφανίζομαι στα αποτελέσματα αναζήτησης ιδιοκτητών
          </label>
        </div>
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
