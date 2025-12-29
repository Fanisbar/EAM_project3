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

export default function VetMedicalProcedure() {
  const [form, setForm] = useState({
    procedureType: "",
    pet: "",
    date: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setForm({
      procedureType: "",
      pet: "",
      date: "",
      notes: "",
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
          <Typography fontWeight={600}>Ιατρικές πράξεις</Typography>
        </Breadcrumbs>
      </Stack>

      {/* TITLE */}
      <Typography variant="h2" sx={{ mb: 3 }}>
        Νέα ιατρική πράξη σε κατοικίδιο
      </Typography>

      {/* FORM */}
      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* ΙΑΤΡΙΚΗ ΠΡΑΞΗ */}
          <TextField
            select
            required
            label="Ιατρική πράξη (*)"
            name="procedureType"
            value={form.procedureType}
            onChange={handleChange}
          >
            <MenuItem value="vaccination">Εμβολιασμός</MenuItem>
            <MenuItem value="sterilization">Στείρωση</MenuItem>
            <MenuItem value="surgery">Χειρουργείο</MenuItem>
            <MenuItem value="birth">Γέννηση</MenuItem>
          </TextField>

          {/* ΚΑΤΟΙΚΙΔΙΟ */}
          <TextField
            select
            required
            label="Κατοικίδιο (*)"
            name="pet"
            value={form.pet}
            onChange={handleChange}
          >
            {/* προσωρινά hardcoded – backend αργότερα */}
            <MenuItem value="rex">Ρεξ (111522029000)</MenuItem>
            <MenuItem value="luna">Λούνα (9988776655)</MenuItem>
          </TextField>

          {/* ΗΜΕΡΟΜΗΝΙΑ */}
          <TextField
            required
            type="date"
            label="Ημερομηνία ενέργειας"
            name="date"
            InputLabelProps={{ shrink: true }}
            value={form.date}
            onChange={handleChange}
          />

          {/* ΠΑΡΑΤΗΡΗΣΕΙΣ */}
          <TextField
            multiline
            minRows={4}
            label="Παρατηρήσεις"
            name="notes"
            value={form.notes}
            onChange={handleChange}
          />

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
