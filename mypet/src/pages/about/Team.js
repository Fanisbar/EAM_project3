import React from "react";
import Header from "../../components/Header";
import { Box, Typography, Container, Grid, Avatar, Paper } from "@mui/material";
import Navigation from "../../components/Navigation";

export default function Team() {
  const members = [
    {
      name: "Μέλος 1",
      role: "Project Manager",
      bio: "Υπεύθυνος για τον συντονισμό της ομάδας.",
    },
    {
      name: "Μέλος 2",
      role: "Frontend Developer",
      bio: "Εξειδικεύεται στη React και Material UI.",
    },
    {
      name: "Μέλος 3",
      role: "UI/UX Designer",
      bio: "Σχεδίασε την εμπειρία χρήστη στο Figma.",
    },
    {
      name: "Μέλος 4",
      role: "Backend Developer",
      bio: "Υπεύθυνος για τη διαχείριση των δεδομένων.",
    },
  ];

  return (
    <Box sx={{ backgroundColor: "background.default", minHeight: "100vh" }}>
      <Header />
      <Container maxWidth="lg" sx={{ pt: "70px", pb: 8 }}>
        <Navigation
          backLabel="Επιστροφή"
          backPath="/"
          crumbs={[{ label: "Αρχική", path: "/" }, { label: "Η ομάδα μας" }]}
        />
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h3"
            sx={{ color: "primary.main", fontWeight: 800, mb: 1 }}
          >
            Η ομάδα μας
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Οι άνθρωποι πίσω από την πλατφόρμα MyPet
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
            sx={{
              textAlign: "center",
              mb: 5,
              fontSize: "1.1rem",
              maxWidth: "800px",
              mx: "auto",
            }}
          >
            Είμαστε μια ομάδα φοιτητών με πάθος για τα ζώα και την καινοτομία. Η
            διαφορετικότητα των γνώσεών μας επέτρεψε να δημιουργήσουμε μια
            ολοκληρωμένη λύση.
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {members.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box sx={{ textAlign: "center" }}>
                  <Avatar
                    sx={{
                      width: 100,
                      height: 100,
                      margin: "0 auto",
                      mb: 2,
                      bgcolor: "primary.main",
                      fontSize: "1.5rem",
                    }}
                  >
                    {member.name.charAt(member.name.length - 1)}
                  </Avatar>
                  <Typography
                    variant="h6"
                    sx={{ color: "primary.main", fontWeight: "bold" }}
                  >
                    {member.name}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    color="secondary.main"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    {member.role}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.bio}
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
