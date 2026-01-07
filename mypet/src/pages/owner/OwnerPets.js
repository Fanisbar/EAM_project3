import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Avatar,
  Stack,
  Divider,
  Paper,
  Collapse,
  Card,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PrintIcon from "@mui/icons-material/Print";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import PetsIcon from "@mui/icons-material/Pets";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import Navigation from "../../components/Navigation";

const formatDate = (dateString) => {
  if (!dateString) return "Άγνωστο";
  return new Date(dateString).toLocaleDateString("el-GR");
};

const OwnerPets = () => {
  const ownerId = localStorage.getItem("userId");

  const [pets, setPets] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPetId, setExpandedPetId] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/pets?ownerId=${ownerId}`)
      .then((res) => res.json())
      .then((data) => setPets(data));
  }, [ownerId]);

  useEffect(() => {
    fetch("http://localhost:5000/medical_records")
      .then((res) => res.json())
      .then((data) => setMedicalRecords(data));
  }, []);

  const handleToggleBooklet = (petId) => {
    setExpandedPetId(expandedPetId === petId ? null : petId);
  };

  const filteredPets = pets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.microchip.includes(searchQuery)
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

      <Container maxWidth={false} sx={{ mt: 4, mb: 8, px: 4 }}>
        <Typography variant="h2" sx={{ mb: 1 }}>
          Τα κατοικίδιά σας
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Διαχειριστείτε το προφίλ και το ψηφιακό βιβλιάριο υγείας των ζώων σας.
        </Typography>

        <Paper sx={{ p: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
            sx={{ mb: 4 }}
          >
            <TextField
              placeholder="Αναζήτηση με όνομα ή Microchip..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 300 }}
            />

            <Typography variant="h6" color="text.secondary">
              Σύνολο: {filteredPets.length}
            </Typography>
          </Stack>

          <Stack spacing={3}>
            {filteredPets.length === 0 ? (
              <Box sx={{ py: 6, textAlign: "center", bgcolor: "#fafafa" }}>
                <Typography color="text.secondary">
                  Δεν βρέθηκαν κατοικίδια.
                </Typography>
              </Box>
            ) : (
              filteredPets.map((pet) => {
                const petRecords = medicalRecords
                  .filter((r) => r.petId === pet.id)
                  .sort(
                    (a, b) => new Date(b.date) - new Date(a.date)
                  );

                return (
                  <Card
                    key={pet.id}
                    variant="outlined"
                    sx={{ p: 3, borderLeft: "6px solid #1e2b5d" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        gap: 3,
                      }}
                    >
                      <Box sx={{ display: "flex", gap: 3 }}>
                        <Avatar
                          src={pet.image}
                          sx={{ width: 100, height: 100 }}
                        >
                          {!pet.image && pet.name[0]}
                        </Avatar>

                        <Box>
                          <Typography variant="h4" fontWeight="bold">
                            {pet.name}
                          </Typography>

                          <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                            <Chip
                              icon={<PetsIcon />}
                              label={pet.type}
                              size="small"
                              variant="outlined"
                            />
                            <Typography color="text.secondary">
                              {pet.breed}
                            </Typography>
                          </Stack>

                          <Button
                            startIcon={<CameraAltIcon />}
                            sx={{ textTransform: "none", p: 0 }}
                            disableRipple
                          >
                            {pet.image
                              ? "Αλλαγή φωτογραφίας"
                              : "Προσθήκη φωτογραφίας"}
                          </Button>
                        </Box>
                      </Box>

                      <Box>
                        <Typography>
                          <strong>Microchip:</strong> {pet.microchip}
                        </Typography>
                        <Typography>
                          <strong>Φύλο:</strong>{" "}
                          {pet.gender === "male"
                            ? "Αρσενικό"
                            : "Θηλυκό"}
                        </Typography>
                        <Typography>
                          <strong>Ημ. Γέννησης:</strong>{" "}
                          {formatDate(pet.birthDate)}
                        </Typography>
                      </Box>

                      <Box>
                        <Button
                          variant={
                            expandedPetId === pet.id
                              ? "outlined"
                              : "contained"
                          }
                          startIcon={
                            expandedPetId === pet.id ? (
                              <VisibilityOffIcon />
                            ) : (
                              <VisibilityIcon />
                            )
                          }
                          onClick={() => handleToggleBooklet(pet.id)}
                        >
                          {expandedPetId === pet.id
                            ? "Απόκρυψη Βιβλιαρίου"
                            : "Προβολή Βιβλιαρίου"}
                        </Button>

                        <Button
                          variant="outlined"
                          startIcon={<PrintIcon />}
                          sx={{ ml: 2 }}
                        >
                          Εκτύπωση
                        </Button>
                      </Box>
                    </Box>

                    <Collapse in={expandedPetId === pet.id}>
                      <Box sx={{ mt: 4 }}>
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{ mb: 2, alignItems: "center" }}
                        >
                          <MedicalInformationIcon color="primary" />
                          <Typography variant="h5" fontWeight="bold">
                            Ατομικό Βιβλιάριο Υγείας
                          </Typography>
                        </Stack>

                        {petRecords.length === 0 ? (
                          <Typography color="text.secondary">
                            Δεν υπάρχουν καταγεγραμμένα ιατρικά δεδομένα.
                          </Typography>
                        ) : (
                          <Stack spacing={2}>
                            {petRecords.map((rec) => (
                              <Paper
                                key={rec.id}
                                variant="outlined"
                                sx={{ p: 2 }}
                              >
                                <Typography fontWeight="bold">
                                  {rec.type}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {rec.description}
                                </Typography>
                                <Divider sx={{ my: 1 }} />
                                <Typography variant="caption">
                                  {formatDate(rec.date)}
                                </Typography>
                                {rec.notes && (
                                  <Typography
                                    variant="body2"
                                    sx={{ mt: 1 }}
                                  >
                                    {rec.notes}
                                  </Typography>
                                )}
                              </Paper>
                            ))}
                          </Stack>
                        )}
                      </Box>
                    </Collapse>
                  </Card>
                );
              })
            )}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default OwnerPets;
