import React from "react";
import Header from "../../components/Header.js";
import "../../styles/AboutPages.css";
import { Box, Typography } from "@mui/material";

export default function Partners() {
  return (
    <div className="about-page-container">
      <Header />
      <Box className="about-header-section">
        <Typography variant="h3" className="about-title">
          Συνεργασίες
        </Typography>
      </Box>
      <Box className="about-content">
        <Typography variant="body1">
          Η ισχύς μας βρίσκεται στις συμμαχίες μας. Το MyPet συνεργάζεται στενά
          με τον Πανελλήνιο Κτηνιατρικό Σύλλογο και κορυφαίες εταιρείες για την
          ασφάλεια των δεδομένων σας.
        </Typography>

        <div className="partners-list">
          <div className="partner-card">
            <span className="partner-title">Κτηνιατρικές Κλινικές</span>
            <p>
              Παροχή δωρεάν λογισμικού διαχείρισης για ιατρεία σε απομακρυσμένες
              περιοχές.
            </p>
          </div>
          <div className="partner-card">
            <span className="partner-title">Φιλοζωικές Οργανώσεις</span>
            <p>
              Ειδικό σύστημα δήλωσης εύρεσης χαμένων ζώων και άμεση ενημέρωση
              εθελοντών.
            </p>
          </div>
          <div className="partner-card">
            <span className="partner-title">Δήμοι & Φορείς</span>
            <p>
              Συνεργασία για την καταγραφή και τον εμβολιασμό των αδέσποτων
              πληθυσμών.
            </p>
          </div>
        </div>
      </Box>
    </div>
  );
}
