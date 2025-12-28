import React from "react";
import Header from "../../components/Header.js";
import Navigation from "../../components/Navigation.js";
import { Box, Typography, Container, Paper } from "@mui/material";

export default function Mission() {
  return (
    <Box sx={{ backgroundColor: "background.default", minHeight: "100vh" }}>
      <Header />
      <Container maxWidth="md" sx={{ pt: "120px", pb: 8 }}>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/"
          crumbs={[
            { label: "Αρχική", path: "/" },
            { label: "Αποστολή & Όραμα" },
          ]}
        />

        <Box sx={{ textAlign: "center", mt: 4, mb: 5 }}>
          <Typography
            variant="h3"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Αποστολή & Όραμα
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
            variant="h5"
            sx={{ color: "primary.main", fontWeight: "bold", mb: 2 }}
          >
            Η Αποστολή μας
          </Typography>
          <Typography
            variant="body1"
            sx={{ mb: 4, fontSize: "1.1rem", color: "#444", lineHeight: 1.8 }}
          >
            Η αποστολή μας είναι να εκσυγχρονίσουμε τον κτηνιατρικό κλάδο
            προσφέροντας εργαλεία που μειώνουν τη γραφειοκρατία και αυξάνουν τον
            χρόνο που αφιερώνει ο γιατρός στη φροντίδα του ζώου. Θέλουμε κάθε
            ιδιοκτήτης να αισθάνεται ασφαλής, γνωρίζοντας ότι όλα τα δεδομένα
            υγείας του κατοικιδίου του είναι κρυπτογραφημένα και προσβάσιμα με
            ένα κλικ.
          </Typography>

          <Typography
            variant="h5"
            sx={{ color: "primary.main", fontWeight: "bold", mb: 2 }}
          >
            Το Όραμά μας
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontSize: "1.1rem", color: "#444", lineHeight: 1.8 }}
          >
            Οραματιζόμαστε ένα μέλλον όπου το MyPet θα αποτελεί το εθνικό
            πρότυπο για την ψηφιακή διαχείριση της υγείας των ζώων,
            διευκολύνοντας την επικοινωνία μεταξύ πολιτών, γιατρών και δημόσιων
            φορέων.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
