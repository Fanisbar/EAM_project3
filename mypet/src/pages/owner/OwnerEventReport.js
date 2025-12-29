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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function OwnerEventReport() {
  // draft | submitted
  const [status, setStatus] = useState("draft");
  const isReadOnly = status === "submitted";

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [form, setForm] = useState({
    type: "",
    date: "",
    time: "",
    location: "",
    pet: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setForm({
      type: "",
      date: "",
      time: "",
      location: "",
      pet: "",
      description: "",
    });
  };

  const handleFinalSubmit = () => {
    setConfirmOpen(false);
    setStatus("submitted");
  };

  return (
    <Box sx={{ maxWidth: 1100 }}>
      {/* TOP */}
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant="outlined"
          size="small"
          component={RouterLink}
          to="/owner"
        >
          ← Επιστροφή
        </Button>

        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Ιδιοκτήτης</Typography>
          <Typography fontWeight={600}>Νέα δήλωση</Typography>
        </Breadcrumbs>
      </Stack>

      <Typography variant="h2" sx={{ mb: 3 }}>
        Νέα δήλωση
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* ΤΥΠΟΣ ΔΗΛΩΣΗΣ */}
          <TextField
            select
            required
            label="Τύπος δήλωσης"
            name="type"
            value={form.type}
            onChange={handleChange}
            disabled={isReadOnly}
          >
            <MenuItem value="loss">Απώλεια</MenuItem>
            <MenuItem value="found">Εύρεση</MenuItem>
          </TextField>

          {/* DATE / TIME / LOCATION */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              fullWidth
              type="date"
              label="Ημερομηνία"
              name="date"
              InputLabelProps={{ shrink: true }}
              value={form.date}
              onChange={handleChange}
              disabled={isReadOnly}
            />

            <TextField
              fullWidth
              type="time"
              label="Ώρα"
              name="time"
              InputLabelProps={{ shrink: true }}
              value={form.time}
              onChange={handleChange}
              disabled={isReadOnly}
            />

            <TextField
              fullWidth
              label="Διεύθυνση / Τοποθεσία"
              name="location"
              value={form.location}
              onChange={handleChange}
              disabled={isReadOnly}
            />
          </Stack>

          {/* PET */}
          <TextField
            select
            label="Επιλογή κατοικιδίου"
            name="pet"
            value={form.pet}
            onChange={handleChange}
            disabled={isReadOnly}
            sx={{ maxWidth: 350 }}
          >
            {/* προσωρινά hardcoded */}
            <MenuItem value="rex">
              Ρεξ (111522029000)
            </MenuItem>
            <MenuItem value="luna">
              Λούνα (9988776655)
            </MenuItem>
          </TextField>

          {/* DESCRIPTION */}
          <TextField
            multiline
            minRows={4}
            label="Περιγραφή / Σημειώσεις"
            name="description"
            value={form.description}
            onChange={handleChange}
            disabled={isReadOnly}
          />

          {/* ACTIONS */}
          {status === "draft" ? (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="space-between"
              sx={{ mt: 2 }}
            >
              <Button
                variant="contained"
                color="error"
                onClick={handleClear}
              >
                Καθαρισμός όλων
              </Button>

              <Stack direction="row" spacing={2}>
                <Button variant="contained" color="primary">
                  Προσωρινή αποθήκευση
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setConfirmOpen(true)}
                >
                  Επιβεβαίωση & καταχώριση
                </Button>
              </Stack>
            </Stack>
          ) : (
            <Typography color="text.secondary">
              Η δήλωση έχει υποβληθεί οριστικά και δεν μπορεί να επεξεργαστεί.
            </Typography>
          )}
        </Stack>
      </Paper>

      {/* CONFIRMATION DIALOG */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
      >
        <DialogTitle>Οριστική υποβολή</DialogTitle>
        <DialogContent>
          Μετά την οριστική υποβολή δεν θα μπορείτε να
          επεξεργαστείτε τη δήλωση. Είστε σίγουρος/η;
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>
            Ακύρωση
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleFinalSubmit}
          >
            Επιβεβαίωση
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
