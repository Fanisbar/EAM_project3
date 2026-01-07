import React, { useState, useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom"; // Προσθήκη useLocation
import { Box, Container, Grid, Typography, Link, Button } from "@mui/material";

export default function Footer() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  // --- LOGIC ---

  const showOwnerLinks = !user || user.role === "owner";

  const showVetLinks = !user || user.role === "vet";

  const linkStyle = {
    display: "block",
    color: "rgba(255, 255, 255, 0.9)",
    textDecoration: "none",
    fontSize: "1rem",
    marginBottom: "0.7rem",
    transition: "opacity 0.2s ease",
    "&:hover": {
      opacity: 0.75,
      textDecoration: "none",
    },
    fontFamily: "inherit",
  };

  const headerStyle = {
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "1rem",
    color: "#ffffff",
    fontFamily: "inherit",
  };

  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(180deg, #1f2f5c, #2b3e73)",
        color: "white",
        pt: 8,
        px: 15,
        pb: 6,
        mt: "auto",
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={12}
          justifyContent={user ? "center" : "flex-start"}
        >
          {/* --- ΣΤΗΛΗ 1: Επικοινωνία --- */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography component="h3" sx={headerStyle}>
              Επικοινωνία
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontSize: "1rem" }}>
              Διεύθυνση: Ευαγγελιστρίας 2, 10183 Αθήνα
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontSize: "1rem" }}>
              Email: info@mypet.gr
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontSize: "1rem" }}>
              Τηλέφωνο: +30 213 164 0000
            </Typography>

            <Box sx={{ mt: "0.75rem" }}>
              <Typography variant="body1" sx={{ fontSize: "1rem" }}>
                Εξυπηρέτηση πελατών:
              </Typography>
              <Typography variant="body1" sx={{ fontSize: "1rem" }}>
                Δευτέρα έως Παρασκευή 09:30 - 18:00
              </Typography>
            </Box>
          </Grid>

          {/* --- ΣΤΗΛΗ 2: Ιδιοκτήτες --- */}
          {showOwnerLinks && (
            <Grid item xs={12} sm={6} md={3}>
              <Typography component="h3" sx={headerStyle}>
                Γρήγορη Πλοήγηση - Ιδιοκτήτες
              </Typography>
              <Link component={RouterLink} to="/owner/my_pets" sx={linkStyle}>
                Τα Κατοικίδιά σας
              </Link>
              <Link
                component={RouterLink}
                to="/owner/find_vets/book_appointment"
                sx={linkStyle}
              >
                Νέο Ραντεβού
              </Link>
              <Link
                component={RouterLink}
                to="/owner/appointments"
                sx={linkStyle}
              >
                Τα Ραντεβού σας
              </Link>
              <Link component={RouterLink} to="/owner/find_vets" sx={linkStyle}>
                Αναζήτηση Κτηνιάτρου
              </Link>
              <Link
                component={RouterLink}
                to="/owner/reports/new"
                sx={linkStyle}
              >
                Νέα Δήλωση
              </Link>
              <Link component={RouterLink} to="/owner/history" sx={linkStyle}>
                Ιστορικό Δηλώσεων
              </Link>
              <Link component={RouterLink} to="/owner/reviews" sx={linkStyle}>
                Αξιολογήσεις
              </Link>
              <Link component={RouterLink} to="/owner/help" sx={linkStyle}>
                Βοήθεια
              </Link>
            </Grid>
          )}

          {/* --- ΣΤΗΛΗ 3: Κτηνίατροι --- */}
          {showVetLinks && (
            <Grid item xs={12} sm={6} md={3}>
              <Typography component="h3" sx={headerStyle}>
                Γρήγορη Πλοήγηση - Κτηνίατροι
              </Typography>
              <Link
                component={RouterLink}
                to="/vet/register-pet"
                sx={linkStyle}
              >
                Καταχώριση νέου ζώου
              </Link>
              <Link component={RouterLink} to="/vet/procedures" sx={linkStyle}>
                Ιατρικές πράξεις
              </Link>
              <Link
                component={RouterLink}
                to="/vet/medical-records"
                sx={linkStyle}
              >
                Ιστορικά
              </Link>
              <Link component={RouterLink} to="/vet/reports" sx={linkStyle}>
                Δηλώσεις συμβάντων
              </Link>
              <Link
                component={RouterLink}
                to="/vet/availability"
                sx={linkStyle}
              >
                Διαθεσιμότητα
              </Link>
              <Link
                component={RouterLink}
                to="/vet/appointments"
                sx={linkStyle}
              >
                Ραντεβού
              </Link>
              <Link component={RouterLink} to="/vet/reviews" sx={linkStyle}>
                Αξιολογήσεις
              </Link>
              <Link component={RouterLink} to="/vet/help" sx={linkStyle}>
                Βοήθεια
              </Link>
            </Grid>
          )}

          {/* --- ΣΤΗΛΗ 4: Νομικά & About  --- */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography component="h3" sx={headerStyle}>
              Νομικά
            </Typography>
            <Link component={RouterLink} to="/terms" sx={linkStyle}>
              Όροι Χρήσης
            </Link>
            <Link component={RouterLink} to="/privacy" sx={linkStyle}>
              Πολιτική Απορρήτου
            </Link>
            <Link component={RouterLink} to="/cookies" sx={linkStyle}>
              Cookies
            </Link>
            <Link component={RouterLink} to="/animal-policy" sx={linkStyle}>
              Πολιτική Προστασίας Ζώων
            </Link>
            <Link component={RouterLink} to="/copyright" sx={linkStyle}>
              Πνευματικά Δικαιώματα
            </Link>

            <Typography component="h3" sx={{ ...headerStyle, mt: 4 }}>
              Σχετικά με εμάς
            </Typography>
            <Link component={RouterLink} to="/about/who" sx={linkStyle}>
              Ποιοι είμαστε
            </Link>
            <Link component={RouterLink} to="/about/mission" sx={linkStyle}>
              Αποστολή & Όραμα
            </Link>
            <Link component={RouterLink} to="/about/team" sx={linkStyle}>
              Η Ομάδα μας
            </Link>
            <Link component={RouterLink} to="/about/partners" sx={linkStyle}>
              Συνεργασίες
            </Link>
          </Grid>
        </Grid>

        {/* --- ΚΑΤΩ ΜΕΡΟΣ --- */}
        <Box
          sx={{
            mt: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            pt: 4,
          }}
        >
          <Button
            component={RouterLink}
            to="/contact"
            variant="outlined"
            sx={{
              color: "black",
              borderColor: "white",
              bgcolor: "white",
              borderWidth: "1px",
              borderRadius: "50px",
              padding: "10px 30px",
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 400,
              "&:hover": {
                borderColor: "white",
                backgroundColor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            Έχετε πρόβλημα; &nbsp;{" "}
            <span style={{ fontWeight: "bold", color: "black" }}>
              Επικοινωνήστε μαζί μας
            </span>
          </Button>

          <Typography variant="body2" sx={{ opacity: 0.6, fontSize: "0.9rem" }}>
            © 2025 MyPet. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
