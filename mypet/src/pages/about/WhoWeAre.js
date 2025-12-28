import React from "react";
import Header from "../../components/Header.js";
import "../../styles/AboutPages.css";
import { Box, Typography, Grid } from "@mui/material";

export default function WhoWeAre() {
  return (
    <div className="about-page-container">
      <Header />
      <Box className="about-header-section">
        <Typography variant="h3" className="about-title">
          Ποιοι Είμαστε
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Η ιστορία πίσω από το MyPet
        </Typography>
      </Box>
      <Box className="about-content">
        <Typography variant="body1">
          Η πλατφόρμα MyPet δημιουργήθηκε το 2024 από μια διεπιστημονική ομάδα
          φοιτητών και επαγγελματιών που εντόπισαν ένα σημαντικό κενό στην
          οργάνωση της υγείας των κατοικιδίων. Παρατηρήσαμε ότι τα παραδοσιακά
          χάρτινα βιβλιάρια συχνά χάνονται, φθείρονται ή απλώς δεν είναι
          διαθέσιμα τη στιγμή μιας έκτακτης ανάγκης.
        </Typography>
        <Typography variant="body1">
          Σήμερα, το MyPet είναι ένας κόμβος ψηφιακών υπηρεσιών που συνδέει
          άμεσα τον κτηνίατρο με τον ιδιοκτήτη. Πιστεύουμε ότι η τεχνολογία
          πρέπει να υπηρετεί τη ζωή και δεν υπάρχει καλύτερος τρόπος από το να
          διασφαλίσουμε ότι οι πιστοί μας φίλοι έχουν πρόσβαση σε ένα πλήρες και
          οργανωμένο ιατρικό ιστορικό, όπου κι αν βρίσκονται.
        </Typography>
      </Box>
    </div>
  );
}
