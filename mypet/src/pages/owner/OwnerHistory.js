import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Avatar,
} from "@mui/material";
import Navigation from "../../components/Navigation.js";

export default function OwnerReportsHistory() {
  const ownerId = localStorage.getItem("userId");

  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState("");
  const [reports, setReports] = useState([]);
  const [loadingReports, setLoadingReports] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/pets?ownerId=${ownerId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to fetch pets");
        return res.json();
      })
      .then((data) => {
        setPets(data);
        if (data.length > 0) {
          setSelectedPet(data[0].id);
        }
      })
      .catch(() => setPets([]));
  }, [ownerId]);

  useEffect(() => {
    setLoadingReports(true);

    fetch(`http://localhost:5000/owner_reports?ownerId=${ownerId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to fetch reports");

        const text = await res.text();
        if (!text) return [];

        return JSON.parse(text);
      })
      .then((data) => {
        setReports(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setReports([]);
      })
      .finally(() => {
        setLoadingReports(false);
      });
  }, [ownerId]);

  const filteredReports = reports.filter(
    (r) => r.petId === selectedPet
  );

  return (
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Ιδιοκτήτης", path: "/owner" },
          { label: "Ιστορικό Δηλώσεων" },
        ]}
      />

      <Typography variant="h2" sx={{ mb: 3 }}>
        Ιστορικό Δηλώσεων
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={4}>
          <Box>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Επιλέξτε Κατοικίδιο
            </Typography>

            <FormControl fullWidth>
              <RadioGroup
                value={selectedPet}
                onChange={(e) => setSelectedPet(e.target.value)}
              >
                {pets.map((pet) => (
                  <Paper
                    key={pet.id}
                    variant="outlined"
                    sx={{
                      mb: 2,
                      p: 2,
                      cursor: "pointer",
                      border:
                        selectedPet === pet.id
                          ? "2px solid #1976d2"
                          : "1px solid #e0e0e0",
                      bgcolor:
                        selectedPet === pet.id ? "#f0f7ff" : "white",
                    }}
                    onClick={() => setSelectedPet(pet.id)}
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
                          <Avatar src={pet.image} alt={pet.name} />
                          <Box>
                            <Typography fontWeight="bold">
                              {pet.name}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              {pet.type} • {pet.breed}
                            </Typography>
                          </Box>
                        </Box>
                      }
                      sx={{ width: "100%", m: 0 }}
                    />
                  </Paper>
                ))}
              </RadioGroup>
            </FormControl>
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Ημερομηνία</TableCell>
                <TableCell>Τύπος Δήλωσης</TableCell>
                <TableCell>Τοποθεσία</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>

            <TableBody>
              {loadingReports ? (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Typography color="text.secondary">
                      Φόρτωση δεδομένων...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : filteredReports.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Typography color="text.secondary">
                      Δεν υπάρχουν δηλώσεις για αυτό το κατοικίδιο
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredReports.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.date}</TableCell>
                    <TableCell>
                      {r.type === "loss" ? "Απώλεια" : "Εύρεση"}
                    </TableCell>
                    <TableCell>{r.location}</TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined">
                        Λεπτομέρειες
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Stack>
      </Paper>
    </Box>
  );
}
