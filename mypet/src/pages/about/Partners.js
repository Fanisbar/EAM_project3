import React from "react";
import Header from "../../components/Header.js";
import { Box, Typography, Container, Grid, Paper } from "@mui/material";
import Navigation from "../../components/Navigation.js";

export default function Partners() {
  const partnerGroups = [
    {
      title: "Κτηνιατρικές Κλινικές",
      desc: "Παροχή δωρεάν λογισμικού διαχείρισης για ιατρεία σε απομακρυσμένες περιοχές.",
    },
    {
      title: "Φιλοζωικές Οργανώσεις",
      desc: "Ειδικό σύστημα δήλωσης εύρεσης χαμένων ζώων και άμεση ενημέρωση εθελοντών.",
    },
    {
      title: "Δήμοι & Φορείς",
      desc: "Συνεργασία για την καταγραφή αδέσποτων και τον έλεγχο των υποχρεωτικών σημάνσεων.",
    },
  ];

  return (
    <Box sx={{ backgroundColor: "background.default", minHeight: "100vh" }}>
      <Header />
      <Container maxWidth="md" sx={{ pt: "70px", pb: 8 }}>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/"
          crumbs={[{ label: "Αρχική", path: "/" }, { label: "Συνεργασίες" }]}
        />
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            variant="h3"
            sx={{ color: "primary.main", fontWeight: 800, mb: 1 }}
          >
            Συνεργασίες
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
            sx={{ mb: 4, fontSize: "1.1rem", textAlign: "center" }}
          >
            Η ισχύς μας βρίσκεται στις συμμαχίες μας. Το MyPet συνεργάζεται
            στενά με τον Πανελλήνιο Κτηνιατρικό Σύλλογο.
          </Typography>

          <Grid container spacing={3}>
            {partnerGroups.map((group, index) => (
              <Grid item xs={12} key={index}>
                <Box
                  sx={{
                    p: 2,
                    borderLeft: "4px solid",
                    borderColor: "secondary.main",
                    bgcolor: "rgba(59, 181, 74, 0.05)",
                    borderRadius: "0 8px 8px 0",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ color: "primary.main", fontWeight: "bold" }}
                  >
                    {group.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {group.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
