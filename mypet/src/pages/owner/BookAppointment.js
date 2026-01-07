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
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import Navigation from "../../components/Navigation";
import Header from "../../components/Header"; // Import Header

const BookAppointment = () => {
  const location = useLocation();

  // --- 1. INITIALIZATION ---
  const initialState = location.state || {};

  // Έλεγχος χρήστη & διαδρομής
  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const isGuest = !currentUser;

  // Αν το URL δεν ξεκινάει με /owner, είναι public
  const isPublic = !location.pathname.startsWith("/owner");

  const { vet, slot } = initialState.vet
    ? initialState
    : {
        vet: { name: "Άγνωστος", address: "-", price: "-" },
        slot: { day: "-", time: "-" },
      };

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [loadingPets, setLoadingPets] = useState(false);

  // --- 2. FORM STATE ---


  // Στοιχεία Χρήστη (Κοινό state)
  const [contactDetails, setContactDetails] = useState({
    fullName: "",
    phone: "",
    email: "",
  });

  // Mode επεξεργασίας για Owners
  const [isEditingContact, setIsEditingContact] = useState(false);

  // Ζώα
  const [myPets, setMyPets] = useState([]);
  const [selectedPetValue, setSelectedPetValue] = useState("other");

  // Στοιχεία Νέου Ζώου
  const [newPetDetails, setNewPetDetails] = useState({
    type: "",
    gender: "",
    name: "",
  });

  // Είδος Επίσκεψης
  const [visitType, setVisitType] = useState("Εξέταση");

  // Errors
  const [errors, setErrors] = useState({});

  // --- 3. EFFECTS ---
  useEffect(() => {
    if (!isGuest && currentUser) {
      setContactDetails({
        fullName: currentUser.firstName + " " + currentUser.lastName,
        phone: currentUser.phone || "",
        email: currentUser.email || "",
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

  // --- VALIDATION ---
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

  const handleConfirm = () => {
    if (validateForm()) {
      console.log("Booking Confirmed:", {
        user: contactDetails,
        pet:
          selectedPetValue === "other"
            ? newPetDetails
            : myPets.find((p) => p.id === selectedPetValue),
        slot,
        vet,
      });
      setBookingSuccess(true);
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  };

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

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 3 }}>
              {/* --- 1. ΣΤΟΙΧΕΙΑ ΧΡΗΣΤΗ --- */}
              <Box sx={{ mb: 5 }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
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
                  Στοιχεία Επικοινωνίας
                </Typography>

                {!isGuest && !isEditingContact ? (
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
                          {contactDetails.email} | {contactDetails.phone}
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
                    <Grid item xs={12}>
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
              </Box>

              {/* --- 2. ΕΠΙΛΟΓΗ ΚΑΤΟΙΚΙΔΙΟΥ --- */}
              <Box sx={{ mb: 5 }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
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
                  <CircularProgress size={24} />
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
                            <Grid container spacing={2}>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  select
                                  label="Είδος Ζώου"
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
              </Box>

              {/* --- 3. ΛΕΠΤΟΜΕΡΕΙΕΣ --- */}
              <Box>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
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
                  sx={{ mb: 3, mt: 1 }}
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
              </Box>
            </Paper>
          </Grid>

          {/* ΔΕΞΙΑ: ΣΥΝΟΨΗ */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 4,
                bgcolor: "#1e2b5d",
                color: "white",
                position: "sticky",
                top: 20,
                borderRadius: 3,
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
              <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.2)" }} />
              <Button
                fullWidth
                variant="contained"
                color="success"
                size="large"
                onClick={handleConfirm}
                sx={{ fontWeight: "bold", py: 2 }}
              >
                Επιβεβαίωση Ραντεβού
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BookAppointment;
