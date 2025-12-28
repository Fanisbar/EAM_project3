import React from "react";
import Header from "../../components/Header.js";
import "../../styles/AboutPages.css";
import { Box, Typography } from "@mui/material";

export default function Mission() {
  return (
    <div className="about-page-container">
      <Header />
      <Box className="about-header-section">
        <Typography variant="h3" className="about-title">
          Αποστολή & Όραμα
        </Typography>
      </Box>
      <Box className="about-content">
        <Typography
          variant="h5"
          sx={{ color: "#1E2B5D", fontWeight: "bold", mb: 2 }}
        >
          Η Αποστολή μας
        </Typography>
        <Typography variant="body1">
          Η αποστολή μας είναι να εκσυγχρονίσουμε τον κτηνιατρικό κλάδο
          προσφέροντας εργαλεία που μειώνουν τη γραφειοκρατία και αυξάνουν τον
          χρόνο που αφιερώνει ο γιατρός στη φροντίδα του ζώου. Θέλουμε κάθε
          ιδιοκτήτης να αισθάνεται ασφαλής, γνωρίζοντας ότι όλα τα δεδομένα
          υγείας του κατοικιδίου του είναι κρυπτογραφημένα και προσβάσιμα με ένα
          κλικ.
        </Typography>

        <Typography
          variant="h5"
          sx={{ color: "#1E2B5D", fontWeight: "bold", mt: 4, mb: 2 }}
        >
          Το Όραμά μας
        </Typography>
        <Typography variant="body1">
          Οραματιζόμαστε ένα μέλλον όπου το MyPet θα αποτελεί το εθνικό πρότυπο
          για την ψηφιακή διαχείριση της δημόσιας υγείας των ζώων συντροφιάς.
          Στόχος μας είναι η εξάλειψη των αδέσποτων μέσω του συστήματος
          ιχνηλασιμότητας και η δημιουργία μιας κοινότητας όπου η πρόληψη θα
          είναι προτεραιότητα για κάθε σπίτι.
        </Typography>
      </Box>
    </div>
  );
}
