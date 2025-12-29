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
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function VetEventReport() {
  // κατάσταση φόρμας: draft | submitted
  const [status, setStatus] = useState("draft");
  const isReadOnly = status === "submitted";

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [form, setForm] = useState({
    microchip: "",
    species: "",
    gender: "",
    name: "",
    birthDate: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmitFinal = () => {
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
          to="/vet"
        >
          ← Επιστροφή
        </Button>

        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Κτηνίατρος</Typography>
          <Typography fontWeight={600}>Δηλώσεις συμβάντων</Typography>
        </Breadcrumbs>
      </Stack>

      <Typography variant="h2" sx={{ mb: 3 }}>
        Δηλώσεις συμβάντων
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={4}>
          {/* ============================= */}
          {/* ΤΑΥΤΟΤΗΤΑ ΚΑΤΟΙΚΙΔΙΟΥ */}
          {/* ============================= */}
          <Box>
            <Typography variant="h4" sx={{ mb: 2 }}>
              Ταυτότητα κατοικιδίου
            </Typography>

            <Stack spacing={3}>
              <TextField
                required
                label="Αριθμός μικροτσίπ"
                name="microchip"
                value={form.microchip}
                onChange={handleChange}
                disabled={isReadOnly}
              />

              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <TextField
                  select
                  fullWidth
                  label="Είδος κατοικιδίου"
                  name="species"
                  value={form.species}
                  onChange={handleChange}
                  disabled={isReadOnly}
                >
                  <MenuItem value="dog">Σκύλος</MenuItem>
                  <MenuItem value="cat">Γάτα</MenuItem>
                </TextField>

                <TextField
                  select
                  fullWidth
                  label="Φύλο"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  disabled={isReadOnly}
                >
                  <MenuItem value="male">Αρσενικό</MenuItem>
                  <MenuItem value="female">Θηλυκό</MenuItem>
                </TextField>
              </Stack>

              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <TextField
                  fullWidth
                  label="Όνομα"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={isReadOnly}
                />

                <TextField
                  fullWidth
                  type="date"
                  label="Ημερομηνία γέννησης"
                  name="birthDate"
                  InputLabelProps={{ shrink: true }}
                  value={form.birthDate}
                  onChange={handleChange}
                  disabled={isReadOnly}
                />
              </Stack>
            </Stack>
          </Box>

          <Divider />

          {/* ============================= */}
          {/* ΣΥΜΒΑΝ ΖΩΗΣ */}
          {/* ============================= */}
          <Box>
            <Typography variant="h4" sx={{ mb: 2 }}>
              Δήλωση συμβάντος
            </Typography>

            <Stack spacing={3}>
              <TextField
                select
                label="Είδος συμβάντος"
                name="eventType"
                value={form.eventType}
                onChange={handleChange}
                disabled={isReadOnly}
              >
                <MenuItem value="loss">Απώλεια</MenuItem>
                <MenuItem value="found">Εύρεση</MenuItem>
                <MenuItem value="transfer">Μεταβίβαση</MenuItem>
                <MenuItem value="adoption">Υιοθεσία</MenuItem>
                <MenuItem value="foster">Αναδοχή</MenuItem>
              </TextField>

              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <TextField
                  fullWidth
                  type="date"
                  label="Ημερομηνία συμβάντος"
                  name="eventDate"
                  InputLabelProps={{ shrink: true }}
                  value={form.eventDate}
                  onChange={handleChange}
                  disabled={isReadOnly}
                />

                <TextField
                  fullWidth
                  type="time"
                  label="Ώρα"
                  name="eventTime"
                  InputLabelProps={{ shrink: true }}
                  value={form.eventTime}
                  onChange={handleChange}
                  disabled={isReadOnly}
                />
              </Stack>

              <TextField
                label="Τοποθεσία / Διεύθυνση"
                name="location"
                value={form.location}
                onChange={handleChange}
                disabled={isReadOnly}
              />

              <TextField
                multiline
                minRows={4}
                label="Περιγραφή συμβάντος"
                name="description"
                value={form.description}
                onChange={handleChange}
                disabled={isReadOnly}
              />
            </Stack>
          </Box>

          {/* ============================= */}
          {/* ACTIONS */}
          {/* ============================= */}
          {status === "draft" ? (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="space-between"
            >
              <Button
                variant="contained"
                color="error"
                onClick={() =>
                  setForm({
                    microchip: "",
                    species: "",
                    gender: "",
                    name: "",
                    birthDate: "",
                    eventType: "",
                    eventDate: "",
                    eventTime: "",
                    location: "",
                    description: "",
                  })
                }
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
                  Οριστική υποβολή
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

      {/* CONFIRM DIALOG */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Οριστική υποβολή</DialogTitle>
        <DialogContent>
          Μετά την οριστική υποβολή δεν θα μπορείτε να επεξεργαστείτε τα στοιχεία.
          Είστε σίγουρος/η;
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Ακύρωση</Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleSubmitFinal}
          >
            Επιβεβαίωση
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
