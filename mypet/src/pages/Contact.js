import React, { useState } from "react";
import {
  Container,
  Grid,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";

function Contact() {
  const navigate = useNavigate();

  // State για τα δεδομένα της φόρμας
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });

  // State για τα μηνύματα λάθους
  const [errors, setErrors] = useState({});

  // State για το Dialog Επιτυχίας
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

  // Συνάρτηση ελέγχου 
  const validate = () => {
    let tempErrors = {};
    // Έλεγχος Email με Regex
    const emailRegex = /\S+@\S+\.\S+/;
    // Έλεγχος Τηλεφώνου (10 ψηφία)
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.subject) tempErrors.subject = "Παρακαλώ επιλέξτε ένα θέμα.";
    if (!formData.message) tempErrors.message = "Το μήνυμα είναι υποχρεωτικό.";
    if (!formData.firstName)
      tempErrors.firstName = "Το όνομα είναι υποχρεωτικό.";
    if (!formData.lastName)
      tempErrors.lastName = "Το επίθετο είναι υποχρεωτικό.";

    if (!formData.email) {
      tempErrors.email = "Το email είναι υποχρεωτικό.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Το email δεν είναι έγκυρο.";
    }

    if (formData.phone && !phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
      tempErrors.phone = "Το τηλέφωνο πρέπει να έχει 10 ψηφία.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Καθαρισμός του λάθους όταν ο χρήστης γράφει
    if (!!errors[e.target.name])
      setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form Data Submitted:", formData);
      setOpenSuccessDialog(true);
    }
  };

  // Κλείσιμο Dialog και επιστροφή
  const handleCloseDialog = () => {
    setOpenSuccessDialog(false);
    navigate("/");
  };

  return (
    <Box
      component="main"
      sx={{ pb: 4, pt: "76px", backgroundColor: "#fff", minHeight: "100vh" }}
    >
      <Header />

      <Navigation
        backLabel="Επιστροφή"
        backPath="/"
        crumbs={[{ label: "Αρχική", path: "/" }, { label: "Επικοινωνία" }]}
      />

      <Container maxWidth="lg" sx={{ py: 0, px: { xs: 2.5, md: 3 } }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: "35px",
            fontWeight: 550,
            marginBottom: "40px",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          Επικοινωνήστε κατευθείαν με την ομάδα του myPet
          <br />
          συμπληρώνοντας την παρακάτω φόρμα.
        </Typography>

        <Grid container spacing={5}>
          {/* === ΑΡΙΣΤΕΡΑ: ΦΟΡΜΑ === */}
          <Grid item xs={12} md={6.5}>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 500, mb: 1, color: "#000" }}
              >
                Θέμα επικοινωνίας (*)
              </Typography>
              <TextField
                select
                name="subject"
                fullWidth
                value={formData.subject}
                onChange={handleChange}
                size="small"
                error={!!errors.subject}
                helperText={errors.subject}
                sx={{ mb: 3 }}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" disabled sx={{ color: "#999" }}>
                  Επιλέξτε ένα θέμα
                </MenuItem>
                <MenuItem value="general">Γενική Ερώτηση</MenuItem>
                <MenuItem value="technical">Τεχνικό Πρόβλημα</MenuItem>
                <MenuItem value="collab">Συνεργασία</MenuItem>
              </TextField>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 500, mb: 1, color: "#000" }}
              >
                Πώς μπορούμε να εξυπηρετήσουμε; (*)
              </Typography>
              <TextField
                name="message"
                multiline
                rows={4}
                fullWidth
                placeholder="Πληκτρολογήστε το μήνυμά σας"
                value={formData.message}
                onChange={handleChange}
                error={!!errors.message}
                helperText={errors.message}
                sx={{ mb: 3 }}
              />

              <Typography
                variant="h6"
                sx={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  mt: 4,
                  mb: 2,
                  color: "#000",
                }}
              >
                Προσωπικά στοιχεία
              </Typography>

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    Όνομα (*)
                  </Typography>
                  <TextField
                    name="firstName"
                    fullWidth
                    placeholder="Μαρία"
                    size="small"
                    value={formData.firstName}
                    onChange={handleChange}
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    Επίθετο (*)
                  </Typography>
                  <TextField
                    name="lastName"
                    fullWidth
                    placeholder="Γεωργίου"
                    size="small"
                    value={formData.lastName}
                    onChange={handleChange}
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    Τηλέφωνο
                  </Typography>
                  <TextField
                    name="phone"
                    fullWidth
                    placeholder="69XXXXXXXX"
                    size="small"
                    value={formData.phone}
                    onChange={handleChange}
                    error={!!errors.phone}
                    helperText={errors.phone}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    Email (*)
                  </Typography>
                  <TextField
                    name="email"
                    fullWidth
                    placeholder="mary@mail.com"
                    size="small"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                  />
                </Grid>
              </Grid>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  mt: 2,
                  mb: 8,
                  py: 1.5,
                  bgcolor: "#1677ff",
                  fontWeight: 600,
                  textTransform: "none",
                  fontSize: "1rem",
                  "&:hover": { bgcolor: "#0f5ed7" },
                }}
              >
                Υποβολή
              </Button>
            </Box>
          </Grid>

          {/* === ΔΕΞΙΑ: ΧΑΡΤΗΣ + INFO === */}
          <Grid item xs={12} md={5.5}>
            <Box
              sx={{
                width: "100%",
                height: "260px",
                borderRadius: "8px",
                overflow: "hidden",
                mb: 2,
                bgcolor: "#eee",
              }}
            >
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=Evangelistrias%202,%20Athens&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                style={{ width: "100%", height: "100%", border: "none" }}
              />
            </Box>

            <Box
              sx={{
                bgcolor: "#9dbbff",
                p: 3,
                borderRadius: 2,
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                fontSize: "0.9rem",
                color: "#000",
              }}
            >
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "bold", mb: 0.5 }}
                >
                  Διεύθυνση
                </Typography>
                <Typography variant="body2">
                  Ευαγγελιστρίας 2, 10183, Αθήνα
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "bold", mb: 0.5 }}
                >
                  Email
                </Typography>
                <Typography variant="body2">info@mypet.gr</Typography>
              </Box>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "bold", mb: 0.5 }}
                >
                  Τηλέφωνο
                </Typography>
                <Typography variant="body2">+30 213 164 0000</Typography>
              </Box>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: "bold", mb: 0.5 }}
                >
                  Εξυπηρέτηση πελατών
                </Typography>
                <Typography variant="body2">
                  Δευτέρα έως Παρασκευή 09:30 - 18:00
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* SUCCESS DIALOG */}
      <Dialog
        open={openSuccessDialog}
        onClose={handleCloseDialog}
        slotProps={{
            backdrop: {
              sx: {
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                backdropFilter: 'blur(4px)',
              },
            },
        }}
        PaperProps={{
            sx: {
                borderRadius: 3,
                padding: 1,
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                minWidth: '350px'
            }
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', color: 'success.main', textAlign: 'center', fontSize: '1.5rem' }}>
          Επιτυχής Αποστολή!
        </DialogTitle>
        
        <DialogContent>
          <DialogContentText sx={{ color: 'text.primary', textAlign: 'center', fontSize: '1.1rem', py: 2 }}>
            Το μήνυμά σας εστάλη! Θα επικοινωνήσουμε μαζί σας σύντομα.
          </DialogContentText>
        </DialogContent>
        
        <DialogActions sx={{ p: 2, justifyContent: 'center' }}>
          <Button 
            onClick={handleCloseDialog} 
            variant="contained" 
            color="primary"
            sx={{ borderRadius: 2, px: 4 }}
          >
            Επιστροφή στην Αρχική
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}

export default Contact;
