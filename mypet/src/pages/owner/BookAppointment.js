import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  Avatar,
  Divider,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  MenuItem,
  Checkbox,
  CircularProgress,
  Alert,
  Snackbar,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import Navigation from "../../components/Navigation";
import Header from "../../components/Header";

const BookAppointment = () => {
  const location = useLocation();

  // --- 1. INITIALIZATION ---
  const initialState = location.state || {};

  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const isGuest = !currentUser;

  const isPublic = !location.pathname.startsWith("/owner");

  const { vet, slot } = initialState.vet
    ? initialState
    : {
        vet: { id: "unknown", name: "Άγνωστος", address: "-", price: "-" },
        slot: { day: "-", time: "-" },
      };

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingPets, setLoadingPets] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // --- 2. FORM STATE ---
  const [contactDetails, setContactDetails] = useState({
    fullName: "",
    phone: "",
    email: "",
    afm: "",
  });

  const [isEditingContact, setIsEditingContact] = useState(false);

  // Pets
  const [myPets, setMyPets] = useState([]);
  const [selectedPetValue, setSelectedPetValue] = useState("other");

  const [newPetDetails, setNewPetDetails] = useState({
    type: "",
    gender: "",
    name: "",
  });

  const [visitType, setVisitType] = useState("Εξέταση");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isGuest && currentUser) {
      setContactDetails({
        fullName: currentUser.firstName + " " + currentUser.lastName,
        phone: currentUser.phone || "",
        email: currentUser.email || "",
        afm: currentUser.afm || "",
      });

      const fetchPets = async () => {
        setLoadingPets(true);
        try {
          const res = await fetch(
            `http://localhost:5000/pets?ownerId=${currentUser.id}`
          );
          const data = await res.json();
          setMyPets(data);

          if (data.length > 0) {
            setSelectedPetValue(data[0].id);
          }
        } catch (err) {
          console.error("Failed to fetch pets", err);
        } finally {
          setLoadingPets(false);
        }
      };

      fetchPets();
    }
  }, []);

  // --- 4. VALIDATION ---
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!contactDetails.fullName?.trim()) {
      tempErrors.fullName = "Το ονοματεπώνυμο είναι υποχρεωτικό";
      isValid = false;
    }
    if (!contactDetails.phone?.trim()) {
      tempErrors.phone = "Το τηλέφωνο είναι υποχρεωτικό";
      isValid = false;
    }
    if (!contactDetails.email?.trim()) {
      tempErrors.email = "Το email είναι υποχρεωτικό";
      isValid = false;
    }
    if (!contactDetails.afm?.trim()) {
      tempErrors.afm = "Το ΑΦΜ είναι υποχρεωτικό";
      isValid = false;
    } else if (contactDetails.afm.length < 9) {
      tempErrors.afm = "Μη έγκυρο ΑΦΜ";
      isValid = false;
    }

    if (selectedPetValue === "other") {
      if (!newPetDetails.type) {
        tempErrors.petType = "Επιλέξτε είδος ζώου";
        isValid = false;
      }
      if (!newPetDetails.name?.trim()) {
        tempErrors.petName = "Το όνομα του ζώου είναι υποχρεωτικό";
        isValid = false;
      }
    }

    setErrors(tempErrors);
    return isValid;
  };

  const getRealDate = (dayStr) => {
    const today = new Date();
    if (dayStr === "Σήμερα") {
      return today.toISOString().split("T")[0];
    } else if (dayStr === "Αύριο") {
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().split("T")[0];
    }
    return dayStr;
  };

  // --- 5. SUBMISSION HANDLER ---
  const handleConfirm = async () => {
    if (!validateForm()) {
      window.scrollTo(0, 0);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      let finalPetId = selectedPetValue;
      let finalPetDetails = null; // Χρήσιμο αν είναι guest

      // Α. ΔΙΑΧΕΙΡΙΣΗ ΚΑΤΟΙΚΙΔΙΟΥ
      if (isGuest) {
        finalPetDetails = newPetDetails;
        finalPetId = null;
      } else {
        if (selectedPetValue === "other") {
          const newPetPayload = {
            ownerId: currentUser.id,
            name: newPetDetails.name,
            type: newPetDetails.type,
            gender: newPetDetails.gender || "unknown",
            microchip: "",
            image: "",
          };

          const petRes = await fetch("http://localhost:5000/pets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPetPayload),
          });

          if (!petRes.ok) throw new Error("Αποτυχία δημιουργίας κατοικιδίου");
          const createdPet = await petRes.json();
          finalPetId = createdPet.id;
        }
      }

      // Β. ΔΗΜΙΟΥΡΓΙΑ ΡΑΝΤΕΒΟΥ
      const appointmentPayload = {
        vetId: vet.id || "1",
        ownerId: isGuest ? null : currentUser.id,

        guestDetails: isGuest
          ? {
              fullName: contactDetails.fullName,
              phone: contactDetails.phone,
              email: contactDetails.email,
              afm: contactDetails.afm,
            }
          : null,

        petId: finalPetId,
        guestPetDetails: finalPetDetails,

        date: getRealDate(slot.day),
        time: slot.time,
        type: visitType,
        status: "pending",
        notes: "",
        createdAt: new Date().toISOString(),
      };

      const appRes = await fetch("http://localhost:5000/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointmentPayload),
      });

      if (!appRes.ok) throw new Error("Αποτυχία κράτησης ραντεβού");

      setBookingSuccess(true);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error(err);
      setErrorMsg("Προέκυψε σφάλμα κατά την κράτηση. Παρακαλώ δοκιμάστε ξανά.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- SUCCESS SCREEN ---
  if (bookingSuccess) {
    return (
      <Box sx={{ paddingTop: isPublic ? "76px" : 0 }}>
        {isPublic && <Header />}
        <Navigation
          backLabel="Αρχική"
          backPath="/"
          crumbs={[{ label: "Αρχική", path: "/" }, { label: "Επιβεβαίωση" }]}
        />
        <Container maxWidth="md" sx={{ mt: 8, textAlign: "center" }}>
          <Paper elevation={3} sx={{ p: 6, borderRadius: 4 }}>
            <CheckCircleIcon color="success" sx={{ fontSize: 100, mb: 3 }} />
            <Typography
              variant="h3"
              fontWeight="bold"
              gutterBottom
              sx={{ color: "#2e7d32" }}
            >
              Το ραντεβού κατοχυρώθηκε!
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 5 }}>
              Θα λάβετε email επιβεβαίωσης στο{" "}
              <strong>{contactDetails.email}</strong>.
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to={isGuest ? "/" : "/owner/appointments"}
              sx={{ px: 5, py: 1.5, fontSize: "1.1rem", fontWeight: "bold" }}
            >
              {isGuest ? "Επιστροφή στην Αρχική" : "Τα Ραντεβού μου"}
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  // --- FORM SCREEN ---
  return (
    <Box sx={{ paddingTop: isPublic ? "76px" : 0 }}>
      {isPublic && <Header />}

      <Navigation
        backLabel="Επιστροφή"
        backPath={-1}
        crumbs={[
          {
            label: "Αναζήτηση",
            path: isPublic ? "/vet_search" : "/owner/find_vets",
          },
          { label: "Κράτηση" },
        ]}
      />

      <Container maxWidth="lg" sx={{ mt: 4, mb: 8, px: 4 }}>
        <Typography variant="h3" fontWeight="bold" sx={{ mb: 4 }}>
          {isGuest ? "Στοιχεία Κράτησης (Επισκέπτης)" : "Ολοκλήρωση Κράτησης"}
        </Typography>

        {errorMsg && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {errorMsg}
          </Alert>
        )}

        <Grid container spacing={4} alignItems="flex-start">
          <Grid item xs={12} md={8}>
            {/* --- ΚΟΥΤΙ 1: ΣΤΟΙΧΕΙΑ --- */}
            <Paper
              sx={{ p: 4, borderRadius: 3, border: "1px solid #e0e0e0", mb: 3 }}
            >
              <Typography
                variant="h6"
                fontWeight="bold"
                gutterBottom
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
              >
                <Avatar
                  sx={{
                    width: 28,
                    height: 28,
                    fontSize: "0.9rem",
                    bgcolor: "primary.main",
                  }}
                >
                  1
                </Avatar>
                Στοιχεία Επικοινωνίας & Ταυτοποίηση
              </Typography>

              {!isGuest && !isEditingContact ? (
                // VIEW MODE OWNER
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    bgcolor: "#f9f9f9",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar sx={{ bgcolor: "#1e2b5d" }}>
                      {contactDetails.fullName.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography fontWeight="bold">
                        {contactDetails.fullName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        ΑΦΜ: {contactDetails.afm || "-"} |{" "}
                        {contactDetails.phone}
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    startIcon={<EditIcon />}
                    size="small"
                    onClick={() => setIsEditingContact(true)}
                  >
                    Επεξεργασία
                  </Button>
                </Paper>
              ) : (
                // EDIT MODE
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Ονοματεπώνυμο"
                      required
                      value={contactDetails.fullName}
                      onChange={(e) =>
                        setContactDetails({
                          ...contactDetails,
                          fullName: e.target.value,
                        })
                      }
                      error={!!errors.fullName}
                      helperText={errors.fullName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Τηλέφωνο"
                      required
                      value={contactDetails.phone}
                      onChange={(e) =>
                        setContactDetails({
                          ...contactDetails,
                          phone: e.target.value,
                        })
                      }
                      error={!!errors.phone}
                      helperText={errors.phone}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      required
                      value={contactDetails.email}
                      onChange={(e) =>
                        setContactDetails({
                          ...contactDetails,
                          email: e.target.value,
                        })
                      }
                      error={!!errors.email}
                      helperText={errors.email}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="ΑΦΜ (Μοναδικό Στοιχείο)"
                      required
                      placeholder="9 ψηφία"
                      value={contactDetails.afm}
                      onChange={(e) =>
                        setContactDetails({
                          ...contactDetails,
                          afm: e.target.value,
                        })
                      }
                      error={!!errors.afm}
                      helperText={errors.afm}
                    />
                  </Grid>
                  {!isGuest && (
                    <Grid item xs={12}>
                      <Button
                        size="small"
                        onClick={() => setIsEditingContact(false)}
                      >
                        Ακύρωση επεξεργασίας
                      </Button>
                    </Grid>
                  )}
                </Grid>
              )}
            </Paper>

            {/* --- ΚΟΥΤΙ 2: ΕΠΙΛΟΓΗ ΖΩΟΥ --- */}
            <Paper
              sx={{ p: 4, borderRadius: 3, border: "1px solid #e0e0e0", mb: 3 }}
            >
              <Typography
                variant="h6"
                fontWeight="bold"
                gutterBottom
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
              >
                <Avatar
                  sx={{
                    width: 28,
                    height: 28,
                    fontSize: "0.9rem",
                    bgcolor: "primary.main",
                  }}
                >
                  2
                </Avatar>
                {isGuest ? "Στοιχεία Κατοικίδιου" : "Επιλέξτε Κατοικίδιο"}
              </Typography>

              {loadingPets ? (
                <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                  <CircularProgress />
                </Box>
              ) : (
                <FormControl fullWidth>
                  <RadioGroup
                    value={selectedPetValue}
                    onChange={(e) => setSelectedPetValue(e.target.value)}
                  >
                    {myPets.map((pet) => (
                      <Paper
                        key={pet.id}
                        variant="outlined"
                        sx={{
                          mb: 2,
                          p: 2,
                          border:
                            selectedPetValue === pet.id
                              ? "2px solid #1976d2"
                              : "1px solid #e0e0e0",
                          bgcolor:
                            selectedPetValue === pet.id ? "#f0f7ff" : "white",
                          cursor: "pointer",
                        }}
                        onClick={() => setSelectedPetValue(pet.id)}
                      >
                        <FormControlLabel
                          value={pet.id}
                          control={<Radio />}
                          label={
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                              }}
                            >
                              <Avatar
                                src={pet.image}
                                alt={pet.name}
                                variant="rounded"
                              />
                              <Box>
                                <Typography fontWeight="bold">
                                  {pet.name}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {pet.type} - {pet.breed || "Ημίαιμο"}
                                </Typography>
                              </Box>
                            </Box>
                          }
                          sx={{ width: "100%", m: 0 }}
                        />
                      </Paper>
                    ))}

                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        border:
                          selectedPetValue === "other"
                            ? "2px solid #1976d2"
                            : "1px solid #e0e0e0",
                        bgcolor:
                          selectedPetValue === "other" ? "#f0f7ff" : "white",
                        cursor: "pointer",
                      }}
                    >
                      <FormControlLabel
                        value="other"
                        control={<Radio />}
                        label={
                          <Typography fontWeight="bold">
                            {" "}
                            {myPets.length > 0
                              ? "Προσθήκη / Άλλο Ζώο"
                              : "Συμπληρώστε τα στοιχεία του ζώου"}{" "}
                          </Typography>
                        }
                        sx={{ width: "100%", m: 0 }}
                        onClick={() => setSelectedPetValue("other")}
                      />

                      {selectedPetValue === "other" && (
                        <Box
                          sx={{
                            mt: 3,
                            p: 2,
                            bgcolor: "white",
                            borderRadius: 1,
                            border: "1px solid #e0e0e0",
                          }}
                        >
                          <Grid container spacing={2} sx={{ width: "100%" }}>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                select
                                label="Είδος"
                                fullWidth
                                required
                                value={newPetDetails.type}
                                onChange={(e) =>
                                  setNewPetDetails({
                                    ...newPetDetails,
                                    type: e.target.value,
                                  })
                                }
                                error={!!errors.petType}
                                helperText={errors.petType}
                                sx={{ minWidth: 150 }}
                              >
                                <MenuItem value="Σκύλος">Σκύλος</MenuItem>
                                <MenuItem value="Γάτα">Γάτα</MenuItem>
                                <MenuItem value="Άλλο">Άλλο</MenuItem>
                              </TextField>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                label="Όνομα"
                                fullWidth
                                required
                                value={newPetDetails.name}
                                onChange={(e) =>
                                  setNewPetDetails({
                                    ...newPetDetails,
                                    name: e.target.value,
                                  })
                                }
                                error={!!errors.petName}
                                helperText={errors.petName}
                              />
                            </Grid>
                          </Grid>
                        </Box>
                      )}
                    </Paper>
                  </RadioGroup>
                </FormControl>
              )}
            </Paper>

            {/* --- ΚΟΥΤΙ 3: ΛΕΠΤΟΜΕΡΕΙΕΣ --- */}
            <Paper sx={{ p: 4, borderRadius: 3, border: "1px solid #e0e0e0" }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                gutterBottom
                sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
              >
                <Avatar
                  sx={{
                    width: 28,
                    height: 28,
                    fontSize: "0.9rem",
                    bgcolor: "primary.main",
                  }}
                >
                  3
                </Avatar>
                Λεπτομέρειες Ραντεβού
              </Typography>
              <TextField
                select
                fullWidth
                label="Τύπος Επίσκεψης"
                value={visitType}
                onChange={(e) => setVisitType(e.target.value)}
                sx={{ mb: 3 }}
              >
                <MenuItem value="Εξέταση">Εξέταση / Check-up</MenuItem>
                <MenuItem value="Εμβολιασμός">Εμβολιασμός</MenuItem>
                <MenuItem value="Ασθένεια / Έκτακτο">
                  Ασθένεια / Έκτακτο
                </MenuItem>
                <MenuItem value="Χειρουργείο">Χειρουργείο</MenuItem>
              </TextField>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Σημειώσεις για τον γιατρό"
                placeholder="Γράψτε εδώ..."
                sx={{ mb: 2 }}
              />
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 4,
                bgcolor: "#1e2b5d",
                color: "white",
                position: "sticky",
                top: 100,
                borderRadius: 3,
                boxShadow: 3,
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  borderBottom: "1px solid rgba(255,255,255,0.2)",
                  pb: 2,
                  fontWeight: "bold",
                }}
              >
                Σύνοψη Ραντεβού
              </Typography>
              <Box sx={{ mt: 3 }}>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  ΚΤΗΝΙΑΤΡΟΣ
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {vet.name}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {vet.address}
                </Typography>
              </Box>
              <Box sx={{ mt: 4 }}>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  ΗΜΕΡΟΜΗΝΙΑ & ΩΡΑ
                </Typography>
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  sx={{ color: "#66bb6a", mt: 0.5 }}
                >
                  {slot.time}
                </Typography>
                <Typography variant="h6">{slot.day}</Typography>
              </Box>

              <Box sx={{ mt: 4 }}>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  ΑΙΤΙΑ
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ color: "#90caf9" }}
                >
                  {visitType}
                </Typography>
              </Box>

              <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.2)" }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 4,
                }}
              >
                <Typography sx={{ fontSize: "1.1rem" }}>Κόστος από:</Typography>
                <Typography variant="h4" fontWeight="bold">
                  {vet.price}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                color="success"
                size="large"
                onClick={handleConfirm}
                disabled={isSubmitting}
                sx={{ fontWeight: "bold", py: 2 }}
              >
                {isSubmitting ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Επιβεβαίωση Ραντεβού"
                )}
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BookAppointment;
