import { useState } from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Button,
  TextField,
  MenuItem,
  Stack,
  Paper,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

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
  };

  return (
    <Box sx={{ maxWidth: 1100 }}>
      {/* TOP */}
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant="outlined"
          size="small"
          component={RouterLink}
          to="/vet"
        >
          ← Επιστροφή
        </Button>

        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Κτηνίατρος</Typography>
          <Typography fontWeight={600}>Καταχώρηση νέου ζώου</Typography>
        </Breadcrumbs>
      </Stack>

      {/* TITLE */}
      <Typography variant="h2" sx={{ mb: 3 }}>
        Καταχωρίστε ένα νέο κατοικίδιο
      </Typography>

      {/* FORM */}
      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* ROW 1 */}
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

          {/* ROW 2 */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              select
              fullWidth
              label="Είδος κατοικιδίου (*)"
              name="species"
              value={form.species}
              onChange={handleChange}
            >
              <MenuItem value="dog">Σκύλος</MenuItem>
              <MenuItem value="cat">Γάτα</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Ηλικία / ημερομηνία γέννησης"
              type="date"
              name="birthDate"
              InputLabelProps={{ shrink: true }}
              value={form.birthDate}
              onChange={handleChange}
            />
          </Stack>

          {/* ROW 3 */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              fullWidth
              label="Τύπος κατοικιδίου"
              name="breed"
              value={form.breed}
              onChange={handleChange}
            />

            <TextField
              select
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

          {/* ROW 4 */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              fullWidth
              label="ΑΦΜ ιδιοκτήτη (*)"
              name="ownerAfm"
              value={form.ownerAfm}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Έναρξη ιδιοκτησίας"
              type="date"
              name="registrationDate"
              InputLabelProps={{ shrink: true }}
              value={form.registrationDate}
              onChange={handleChange}
            />
          </Stack>

          {/* ACTIONS */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="space-between"
            sx={{ mt: 2 }}
          >
            <Button variant="contained" color="error" onClick={handleClear}>
              Καθαρισμός όλων
            </Button>

            <Button variant="contained" color="secondary">
              Επιβεβαίωση & καταχώριση
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
