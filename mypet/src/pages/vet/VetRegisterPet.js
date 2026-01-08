import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Stack,
  Paper,
  Alert,
} from "@mui/material";
import Navigation from "../../components/Navigation";

const API_URL = "http://localhost:5000";

export default function VetRegisterPet() {
  const [form, setForm] = useState({
    microchip: "",
    name: "",
    species: "",
    breed: "",
    gender: "",
    birthDate: "",
    ownerAfm: "",
    registrationDate: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setForm({
      microchip: "",
      name: "",
      species: "",
      breed: "",
      gender: "",
      birthDate: "",
      ownerAfm: "",
      registrationDate: "",
    });
    setError("");
    setSuccess(false);
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const ownerRes = await fetch(
        `${API_URL}/users?afm=${form.ownerAfm}&role=owner`
      );
      const owners = await ownerRes.json();

      if (!owners || owners.length === 0) {
        setError("Δεν βρέθηκε ιδιοκτήτης με αυτό το ΑΦΜ.");
        setLoading(false);
        return;
      }

      const owner = owners[0];

      const payload = {
        id: `p_${Date.now()}`,
        ownerId: owner.id,
        microchip: form.microchip,
        name: form.name,
        type: form.species,
        breed: form.breed,
        gender: form.gender,
        birthDate: form.birthDate,
        registrationDate: form.registrationDate,
        image: "",
      };

      await fetch(`${API_URL}/pets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setSuccess(true);
      handleClear();
    } catch {
      setError("Σφάλμα κατά την καταχώριση. Προσπαθήστε ξανά.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/vet"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Κτηνίατρος", path: "/vet" },
          { label: "Καταχώριση νέου ζώου" },
        ]}
      />

      <Typography variant="h2" sx={{ mb: 3 }}>
        Καταχωρίστε ένα νέο κατοικίδιο
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && (
            <Alert severity="success">
              Το κατοικίδιο καταχωρίστηκε επιτυχώς.
            </Alert>
          )}

          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              required
              fullWidth
              label="Κωδικός μικροτσίπ (*)"
              name="microchip"
              value={form.microchip}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Όνομα"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              select
              required
              fullWidth
              label="Είδος κατοικιδίου (*)"
              name="species"
              value={form.species}
              onChange={handleChange}
            >
              <MenuItem value="Σκύλος">Σκύλος</MenuItem>
              <MenuItem value="Γάτα">Γάτα</MenuItem>
            </TextField>

            <TextField
              fullWidth
              type="date"
              label="Ημερομηνία γέννησης"
              name="birthDate"
              InputLabelProps={{ shrink: true }}
              value={form.birthDate}
              onChange={handleChange}
            />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              fullWidth
              label="Ράτσα"
              name="breed"
              value={form.breed}
              onChange={handleChange}
            />

            <TextField
              select
              required
              fullWidth
              label="Φύλο (*)"
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <MenuItem value="male">Αρσενικό</MenuItem>
              <MenuItem value="female">Θηλυκό</MenuItem>
            </TextField>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              required
              fullWidth
              label="ΑΦΜ ιδιοκτήτη (*)"
              name="ownerAfm"
              value={form.ownerAfm}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              type="date"
              label="Έναρξη ιδιοκτησίας"
              name="registrationDate"
              InputLabelProps={{ shrink: true }}
              value={form.registrationDate}
              onChange={handleChange}
            />
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="space-between"
          >
            <Button variant="contained" color="error" onClick={handleClear}>
              Καθαρισμός όλων
            </Button>

            <Button
              variant="contained"
              color="secondary"
              onClick={handleSubmit}
              disabled={loading}
            >
              Επιβεβαίωση & καταχώριση
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
