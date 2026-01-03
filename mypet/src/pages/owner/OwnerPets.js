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
  Card,
  Chip,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PrintIcon from "@mui/icons-material/Print";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import PetsIcon from "@mui/icons-material/Pets";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import CakeIcon from "@mui/icons-material/Cake";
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
    image: "", // Κενό για να φανεί το Avatar με γράμμα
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
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Ιδιοκτήτης", path: "/owner" },
          { label: "Τα κατοικίδιά σας" },
        ]}
      />

      {/* FULL WIDTH CONTAINER */}
      <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
        {/* TITLE */}
        <Typography variant="h2" sx={{ mb: 1 }}>
          Τα κατοικίδιά σας
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Διαχειριστείτε το προφίλ και το ψηφιακό βιβλιάριο υγείας των ζώων σας.
        </Typography>

        {/* MAIN PAPER */}
        <Paper sx={{ p: 3, width: "100%", boxSizing: "border-box" }}>
          {/* TOOLBAR */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
            sx={{ mb: 4 }}
          >
            {/* Search */}
            <TextField
              placeholder="Αναζήτηση με όνομα ή Microchip..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 300 }}
            />

            {/* Stats */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="h6" color="text.secondary">
                Σύνολο: {filteredPets.length}
              </Typography>
            </Box>
          </Stack>

          {/* PETS LIST */}
          <Stack spacing={3}>
            {filteredPets.length === 0 ? (
              <Box
                sx={{
                  py: 6,
                  textAlign: "center",
                  bgcolor: "#fafafa",
                  borderRadius: 2,
                }}
              >
                <Typography variant="h6" color="text.secondary">
                  Δεν βρέθηκαν κατοικίδια.
                </Typography>
              </Box>
            ) : (
              filteredPets.map((pet) => (
                <Card
                  key={pet.id}
                  variant="outlined"
                  sx={{
                    p: 3,
                    width: "100%",
                    boxSizing: "border-box",
                    borderLeft: "6px solid #1e2b5d", // Accent color
                  }}
                >
                  {/* TOP SECTION: Main Info */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", md: "row" },
                      justifyContent: "space-between",
                      gap: 3,
                    }}
                  >
                    {/* LEFT: Avatar & Basic Details */}
                    <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
                      <Avatar
                        src={pet.image}
                        alt={pet.name}
                        sx={{
                          width: 100,
                          height: 100,
                          bgcolor: "#f0f0f0",
                          border: "1px solid #ccc",
                          color: "#888",
                          fontSize: "2.5rem",
                          fontWeight: "bold",
                        }}
                      >
                        {!pet.image && pet.name[0]}
                      </Avatar>

                      <Box>
                        <Typography
                          variant="h4"
                          fontWeight="bold"
                          sx={{ mb: 0.5 }}
                        >
                          {pet.name}
                        </Typography>

                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{ alignItems: "center", mb: 1 }}
                        >
                          <Chip
                            icon={<PetsIcon fontSize="small" />}
                            label={pet.species}
                            color="primary"
                            size="small"
                            variant="outlined"
                          />
                          <Typography variant="h6" color="text.secondary">
                            {pet.breed}
                          </Typography>
                        </Stack>

                        {/* Edit Photo Button */}
                        <Button
                          startIcon={<CameraAltIcon />}
                          sx={{
                            textTransform: "none",
                            color: "text.secondary",
                            p: 0,
                            minWidth: 0,
                            fontSize: "0.9rem",
                            "&:hover": {
                              bgcolor: "transparent",
                              textDecoration: "underline",
                            },
                          }}
                          disableRipple
                        >
                          {pet.image
                            ? "Αλλαγή φωτογραφίας"
                            : "Προσθήκη φωτογραφίας"}
                        </Button>
                      </Box>
                    </Box>

                    {/* MIDDLE: Key Stats */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ width: 100 }}
                        >
                          Microchip:
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          {pet.chipNumber}
                        </Typography>
                      </Box>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ width: 100 }}
                        >
                          Φύλο:
                        </Typography>
                        <Typography variant="body1">{pet.gender}</Typography>
                      </Box>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ width: 100 }}
                        >
                          Ημ. Γέννησης:
                        </Typography>
                        <Typography variant="body1">
                          {formatDate(pet.birthDate)}
                        </Typography>
                      </Box>
                    </Box>

                    {/* RIGHT: Actions (BIG BUTTONS) */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: { xs: "flex-start", md: "flex-end" },
                        justifyContent: "center",
                        gap: 2,
                      }}
                    >
                      <Button
                        variant={
                          expandedPetId === pet.id ? "outlined" : "contained"
                        }
                        color="primary"
                        startIcon={
                          expandedPetId === pet.id ? (
                            <VisibilityOffIcon />
                          ) : (
                            <VisibilityIcon />
                          )
                        }
                        onClick={() => handleToggleBooklet(pet.id)}
                        sx={{ px: 3, py: 1 }} // Big padding
                      >
                        {expandedPetId === pet.id
                          ? "Απόκρυψη Βιβλιαρίου"
                          : "Προβολή Βιβλιαρίου"}
                      </Button>

                      <Button
                        variant="outlined"
                        color="secondary"
                        startIcon={<PrintIcon />}
                        sx={{ px: 3, py: 1 }} // Big padding
                      >
                        Εκτύπωση
                      </Button>
                    </Box>
                  </Box>

                  {/* COLLAPSIBLE: HEALTH BOOKLET */}
                  <Collapse
                    in={expandedPetId === pet.id}
                    timeout="auto"
                    unmountOnExit
                  >
                    <Box
                      sx={{
                        mt: 3,
                        pt: 3,
                        borderTop: "1px dashed #e0e0e0",
                        bgcolor: "#fafafa",
                        mx: -3, // Extend to edge of card
                        mb: -3, // Extend to bottom
                        px: 3,
                        pb: 3,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mb: 3,
                        }}
                      >
                        <MedicalInformationIcon color="primary" />
                        <Typography
                          variant="h5"
                          fontWeight="bold"
                          color="#1e2b5d"
                        >
                          Ατομικό Βιβλιάριο Υγείας
                        </Typography>
                      </Box>

                      {/* Owner Info Section */}
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          bgcolor: "#e3f2fd",
                          mb: 3,
                          border: "1px solid #bbdefb",
                        }}
                      >
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={4}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              display="block"
                            >
                              Ιδιοκτήτης
                            </Typography>
                            <Typography variant="body1" fontWeight="bold">
                              {pet.ownerName}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} sm={4}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              display="block"
                            >
                              ΑΦΜ
                            </Typography>
                            <Typography variant="body1" fontWeight="bold">
                              {pet.ownerAfm}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} sm={4}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              display="block"
                            >
                              Έναρξη Ιδιοκτησίας
                            </Typography>
                            <Typography variant="body1" fontWeight="bold">
                              {formatDate(pet.ownershipStart)}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Paper>

                      <Grid container spacing={4}>
                        {/* Left: Vaccinations */}
                        <Grid item xs={12} md={6}>
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                              borderBottom: "2px solid #3bb54a",
                              display: "inline-block",
                              mb: 2,
                            }}
                          >
                            Εμβολιασμοί
                          </Typography>
                          <Paper variant="outlined" sx={{ p: 2 }}>
                            <Stack spacing={1}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                }}
                              >
                                <Typography fontWeight="bold">
                                  {pet.vaccineName}
                                </Typography>
                                <Typography color="text.secondary">
                                  {formatDate(pet.lastVaccination)}
                                </Typography>
                              </Box>
                              <Divider />
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  color: "#d32f2f",
                                }}
                              >
                                <Typography variant="body2" fontWeight="bold">
                                  Επόμενος:
                                </Typography>
                                <Typography variant="body2" fontWeight="bold">
                                  {formatDate(pet.nextVaccination)}
                                </Typography>
                              </Box>
                            </Stack>
                          </Paper>
                        </Grid>

                        {/* Right: Medical History */}
                        <Grid item xs={12} md={6}>
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                              borderBottom: "2px solid #1976d2",
                              display: "inline-block",
                              mb: 2,
                            }}
                          >
                            Ιατρικό Ιστορικό
                          </Typography>
                          <Paper
                            variant="outlined"
                            sx={{
                              p: 3,
                              textAlign: "center",
                              bgcolor: "#f5f5f5",
                            }}
                          >
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              fontStyle="italic"
                            >
                              Δεν υπάρχουν καταγεγραμμένα χειρουργεία ή σοβαρά
                              περιστατικά.
                            </Typography>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Box>
                  </Collapse>
                </Card>
              ))
            )}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default OwnerPets;
