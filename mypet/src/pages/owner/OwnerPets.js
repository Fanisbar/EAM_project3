import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  Button,
  Avatar,
  Stack,
  Divider,
  Paper,
  Collapse,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PrintIcon from "@mui/icons-material/Print";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CloseIcon from "@mui/icons-material/Close";
import Navigation from "../../components/Navigation";

const dummyPets = [
  {
    id: 1,
    name: "Ρεξ",
    species: "Σκύλος",
    breed: "Γερμανικός Ποιμενικός",
    birthDate: "2020-05-15",
    chipNumber: "900123456789012",
    gender: "Αρσενικό",
    image: "",
    ownershipStart: "2020-08-01",
    ownerName: "Μαρία Γεωργίου",
    ownerAfm: "123456789",
    lastVaccination: "2024-03-15",
    nextVaccination: "2025-03-15",
    vaccineName: "Nobivac DHPPi",
  },
  {
    id: 2,
    name: "Μπιάνκα",
    species: "Γάτα",
    breed: "Περσίας",
    birthDate: "2022-02-20",
    chipNumber: "945000000012345",
    gender: "Θηλυκό",
    image: "",
    ownershipStart: "2022-04-10",
    ownerName: "Μαρία Γεωργίου",
    ownerAfm: "123456789",
    lastVaccination: "2024-06-12",
    nextVaccination: "2025-06-12",
    vaccineName: "Purevax RCP",
  },
];

const formatDate = (dateString) => {
  if (!dateString) return "Άγνωστο";
  const options = { day: "2-digit", month: "2-digit", year: "numeric" };
  return new Date(dateString).toLocaleDateString("el-GR", options);
};

const OwnerPets = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPetId, setExpandedPetId] = useState(null);

  const handleToggleBooklet = (petId) => {
    setExpandedPetId(expandedPetId === petId ? null : petId);
  };

  const filteredPets = dummyPets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.chipNumber.includes(searchQuery)
  );

  return (
    <div className="page">
      <Navigation
        backLabel="Επιστροφή"
        backPath="/"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Ιδιοκτήτης", path: "/owner" },
          { label: "Τα κατοικίδιά σας" },
        ]}
      />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography
          variant="h2"
          gutterBottom
          sx={{ color: "primary.main", fontWeight: "bold" }}
        >
          Τα κατοικίδιά σας
        </Typography>

        {/* Search Bar */}
        <Paper
          sx={{
            p: "2px 4px",
            display: "flex",
            alignItems: "center",
            mb: 4,
            borderRadius: "30px",
            border: "1px solid #ccc",
            boxShadow: "none",
          }}
        >
          <TextField
            fullWidth
            placeholder="Αναζήτηση κατοικιδίου με όνομα ή κωδικό microchip..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              disableUnderline: true,
              sx: { ml: 1, flex: 1 },
            }}
            variant="standard"
          />
        </Paper>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mb: 2 }}>
          {filteredPets.length} Κατοικίδια
        </Typography>

        <Stack spacing={3}>
          {filteredPets.map((pet) => (
            <Paper
              key={pet.id}
              elevation={3}
              sx={{ overflow: "hidden", border: "1px solid #e0e0e0" }}
            >
              {/* --- ΚΥΡΙΑ ΠΕΡΙΟΧΗ ΚΑΡΤΑΣ --- */}
              <Box sx={{ p: 3, backgroundColor: "#f5f5f5" }}>
                <Grid container spacing={3}>
                  {" "}
                  {/* Αριστερά: Εικόνα & Κουμπί */}
                  <Grid
                    item
                    xs={12}
                    md={3}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center", // Κεντράρισμα οριζόντια
                      justifyContent: "flex-start",
                    }}
                  >
                    <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
                      {pet.name}
                    </Typography>

                    <Avatar
                      src={pet.image}
                      alt={pet.name}
                      sx={{
                        width: 140,
                        height: 140,
                        mb: 2,
                        bgcolor: "white",
                        border: "1px solid #ccc",
                        color: "#ccc",
                        fontSize: "3rem", // Μεγαλύτερο γράμμα αν λείπει η εικόνα
                      }}
                    >
                      {!pet.image && pet.name[0]}
                    </Avatar>

                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<CameraAltIcon />}
                      sx={{
                        backgroundColor: "#1e2b5d",
                        fontSize: "0.75rem",
                        textTransform: "none",
                        width: "100%",
                        maxWidth: "200px", // Περιορισμός πλάτους για να μην απλώνει άσχημα
                        cursor: "default",
                      }}
                    >
                      {pet.image ? "Επεξεργασία" : "Προσθήκη φωτογραφίας"}
                    </Button>
                  </Grid>
                  {/* Δεξιά: Στοιχεία & Actions */}
                  <Grid
                    item
                    xs={12}
                    md={9}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    {/* Πληροφορίες */}
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Stack spacing={1.5}>
                          {" "}
                          <Typography variant="body1">
                            <strong>Τύπος:</strong> {pet.species}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Είδος:</strong> {pet.breed}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Stack spacing={1.5}>
                          <Typography variant="body1">
                            <strong>Κωδικός μικροτσίπ:</strong> {pet.chipNumber}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Ημ/νία γέννησης:</strong>{" "}
                            {formatDate(pet.birthDate)}
                          </Typography>
                          <Typography variant="body1">
                            <strong>Φύλο:</strong> {pet.gender}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>

                    <Divider sx={{ my: 3, borderColor: "#c0c0c0" }} />

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: 2,
                        flexWrap: "wrap",
                      }}
                    >
                      <Button
                        variant={
                          expandedPetId === pet.id ? "outlined" : "contained"
                        }
                        color="primary"
                        startIcon={
                          expandedPetId === pet.id ? (
                            <CloseIcon />
                          ) : (
                            <VisibilityIcon />
                          )
                        }
                        onClick={() => handleToggleBooklet(pet.id)}
                        sx={{ px: 3 }}
                      >
                        {expandedPetId === pet.id
                          ? "Απόκρυψη"
                          : "Προβολή βιβλιαρίου υγείας"}
                      </Button>

                      <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<PrintIcon />}
                        sx={{ cursor: "default", px: 3, color: "white" }}
                      >
                        Εκτύπωση βιβλιαρίου υγείας
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              {/* --- ΠΤΥΣΣΟΜΕΝΗ ΠΕΡΙΟΧΗ (ΒΙΒΛΙΑΡΙΟ) --- */}
              <Collapse
                in={expandedPetId === pet.id}
                timeout="auto"
                unmountOnExit
              >
                <Box
                  sx={{
                    borderTop: "4px solid #1e2b5d",
                    backgroundColor: "#fff",
                    p: 3,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      color: "#1e2b5d",
                      fontWeight: "bold",
                      mb: 3,
                      textAlign: "center",
                    }}
                  >
                    Ατομικό Βιβλιάριο Υγείας: {pet.name}
                  </Typography>

                  <Paper elevation={0} sx={{ p: 2, bgcolor: "#f0f0f0", mb: 3 }}>
                    <Typography
                      variant="h6"
                      align="center"
                      sx={{ fontWeight: "bold", mb: 2, fontSize: "1rem" }}
                    >
                      Στοιχεία Ιδιοκτήτη
                    </Typography>
                    <Grid
                      container
                      spacing={2}
                      justifyContent="center"
                      sx={{ textAlign: "center" }}
                    >
                      <Grid item xs={12} sm={4}>
                        <Typography variant="body2">
                          <strong>Έναρξη ιδιοκτησίας:</strong>{" "}
                          {formatDate(pet.ownershipStart)}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Typography variant="body2">
                          <strong>Ονοματεπώνυμο:</strong> {pet.ownerName}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Typography variant="body2">
                          <strong>ΑΦΜ:</strong> {pet.ownerAfm}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  <Grid container sx={{ border: "1px solid #ccc" }}>
                    <Grid
                      item
                      xs={12}
                      md={6}
                      sx={{
                        p: 2,
                        borderRight: { md: "1px solid #ccc" },
                        borderBottom: { xs: "1px solid #ccc", md: "none" },
                      }}
                    >
                      <Typography
                        variant="h6"
                        align="center"
                        sx={{ fontWeight: "bold", mb: 2, color: "#3bb54a" }}
                      >
                        Εμβολιασμοί
                      </Typography>

                      <Box sx={{ textAlign: "center", p: 1 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: "bold" }}
                        >
                          {pet.vaccineName}
                        </Typography>
                        <Typography variant="body2">
                          Ημ/νία: {formatDate(pet.lastVaccination)}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="error"
                          sx={{ mt: 0.5 }}
                        >
                          Επόμενος εμβολιασμός: {formatDate(pet.nextVaccination)}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6} sx={{ p: 2 }}>
                      <Typography
                        variant="h6"
                        align="center"
                        sx={{ fontWeight: "bold", mb: 2, color: "#3bb54a" }}
                      >
                        Χειρουργεία / Άλλες Επεμβάσεις
                      </Typography>
                      <Typography
                        variant="body1"
                        align="center"
                        sx={{
                          mt: 2,
                          fontStyle: "italic",
                          color: "text.secondary",
                        }}
                      >
                        Κανένα καταγεγραμμένο συμβάν.
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Collapse>
            </Paper>
          ))}

          {filteredPets.length === 0 && (
            <Typography variant="body1" sx={{ mt: 2, fontStyle: "italic" }}>
              Δεν βρέθηκαν κατοικίδια με αυτά τα κριτήρια.
            </Typography>
          )}
        </Stack>
      </Container>
    </div>
  );
};

export default OwnerPets;
