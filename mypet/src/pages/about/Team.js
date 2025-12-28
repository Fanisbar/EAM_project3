import React from "react";
import Header from "../../components/Header";
import "../../styles/AboutPages.css";
import { Box, Typography, Grid, Avatar } from "@mui/material";

export default function Team() {
  const members = [
    {
      name: "Μέλος 1",
      role: "Project Manager",
      bio: "Υπεύθυνος για τον συντονισμό και την οργάνωση της ομάδας.",
    },
    {
      name: "Μέλος 2",
      role: "Frontend Developer",
      bio: "Εξειδικεύεται στη δημιουργία διεπαφών με React και Material UI.",
    },
    {
      name: "Μέλος 3",
      role: "UI/UX Designer",
      bio: "Σχεδίασε την εμπειρία χρήστη και το οπτικό κομμάτι στο Figma.",
    },
    {
      name: "Μέλος 4",
      role: "Backend Developer",
      bio: "Υπεύθυνος για τη διαχείριση των δεδομένων και τη βάση του MyPet.",
    },
  ];

  return (
    <div className="about-page-container">
      <Header />
      <Box className="about-header-section">
        <Typography variant="h3" className="about-title">
          Η ομάδα μας
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Οι άνθρωποι πίσω από την πλατφόρμα MyPet
        </Typography>
      </Box>

      <Box className="about-content">
        <Typography variant="body1">
          Είμαστε μια ομάδα φοιτητών με πάθος για τα ζώα και την καινοτομία. Η
          διαφορετικότητα των γνώσεών μας —από τον προγραμματισμό μέχρι τον
          σχεδιασμό— μας επέτρεψε να δημιουργήσουμε μια ολοκληρωμένη λύση για τη
          φροντίδα των κατοικιδίων.
        </Typography>

        <Grid container spacing={4} className="team-grid" sx={{ mt: 2 }}>
          {members.map((member, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box className="team-member" sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    margin: "0 auto",
                    mb: 2,
                    bgcolor: "#1E2B5D",
                    fontSize: "2rem",
                  }}
                >
                  {member.name.charAt(member.name.length - 1)}
                </Avatar>
                <Typography
                  variant="h6"
                  sx={{ color: "#1E2B5D", fontWeight: "bold" }}
                >
                  {member.name}
                </Typography>
                <Typography variant="subtitle2" color="primary" gutterBottom>
                  {member.role}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {member.bio}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </div>
  );
}
