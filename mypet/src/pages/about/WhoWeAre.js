import React from "react";
import Header from "../../components/Header.js";
import Navigation from "../../components/Navigation.js";
import { Box, Typography, Container, Paper } from "@mui/material";

export default function WhoWeAre() {
  return (
    <Box sx={{ backgroundColor: "background.default", minHeight: "100vh" }}>
      <Header />
      <Container maxWidth="md" sx={{ pt: "70px", pb: 8 }}>
        {/* Το Navigation είναι έξω από το Paper για να μην επηρεάζεται από το στυλ του */}
        <Navigation
          backLabel="Επιστροφή"
          backPath="/"
          crumbs={[{ label: "Αρχική", path: "/" }, { label: "Ποιοι Είμαστε" }]}
        />

        <Box sx={{ textAlign: "center", mt: 4, mb: 5 }}>
          <Typography
            variant="h3"
            sx={{ color: "primary.main", fontWeight: 800, mb: 1 }}
          >
            Ποιοι Είμαστε
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Η ιστορία πίσω από το MyPet
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 3,
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Typography
            variant="body1"
            sx={{ mb: 3, fontSize: "1.1rem", color: "#444", lineHeight: 1.8 }}
          >
            Η πλατφόρμα MyPet δημιουργήθηκε το 2024 από μια διεπιστημονική ομάδα
            φοιτητών και επαγγελματιών που εντόπισαν ένα σημαντικό κενό στην
            οργάνωση της υγείας των κατοικιδίων.
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontSize: "1.1rem", color: "#444", lineHeight: 1.8 }}
          >
            Σήμερα, το MyPet είναι ένας κόμβος ψηφιακών υπηρεσιών που συνδέει
            άμεσα τον κτηνίατρο με τον ιδιοκτήτη.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
