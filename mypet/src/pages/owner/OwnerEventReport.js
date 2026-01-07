import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Stack,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Avatar,
  MenuItem,
} from "@mui/material";
import Navigation from "../../components/Navigation.js";

export default function OwnerEventReport() {
  const ownerId = localStorage.getItem("userId");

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

  const [pets, setPets] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/pets?ownerId=${ownerId}`)
      .then((res) => res.json())
      .then((data) => {
        setPets(data);
        if (data.length > 0) {
          setForm((prev) => ({ ...prev, pet: data[0].id }));
        }
      });
  }, [ownerId]);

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

  const submitOwnerReport = async (finalStatus) => {
    const payload = {
      id: `or_${Date.now()}`,
      ownerId,
      type: form.type,
      petId: form.pet,
      date: form.date,
      time: form.time,
      location: form.location,
      description: form.description,
      status: finalStatus,
      createdAt: new Date().toISOString(),
    };

    await fetch("http://localhost:5000/owner_reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  };

  const handleFinalSubmit = async () => {
    await submitOwnerReport("submitted");
    setConfirmOpen(false);
    setStatus("submitted");
  };

  return (
    <Box>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/"
        crumbs={[
          { label: "Αρχική", path: "/owner" },
          { label: "Ιδιοκτήτης", path: "/owner" },
          { label: "Νέα Δήλωση" },
        ]}
      />

      <Typography variant="h2" sx={{ mb: 3 }}>
        Νέα δήλωση
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={4}>
          <TextField
            select
            fullWidth
            label="Τύπος δήλωσης"
            name="type"
            value={form.type}
            onChange={handleChange}
            disabled={isReadOnly}
          >
            <MenuItem value="loss">Απώλεια</MenuItem>
            <MenuItem value="found">Εύρεση</MenuItem>
          </TextField>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <TextField
              type="date"
              label="Ημερομηνία"
              name="date"
              InputLabelProps={{ shrink: true }}
              value={form.date}
              onChange={handleChange}
              disabled={isReadOnly}
              fullWidth
            />
            <TextField
              type="time"
              label="Ώρα"
              name="time"
              InputLabelProps={{ shrink: true }}
              value={form.time}
              onChange={handleChange}
              disabled={isReadOnly}
              fullWidth
            />
            <TextField
              label="Τοποθεσία"
              name="location"
              value={form.location}
              onChange={handleChange}
              disabled={isReadOnly}
              fullWidth
            />
          </Stack>

          <Box>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Επιλέξτε Κατοικίδιο
            </Typography>

            <FormControl fullWidth>
              <RadioGroup
                value={form.pet}
                onChange={(e) =>
                  setForm({ ...form, pet: e.target.value })
                }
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
                        form.pet === pet.id
                          ? "2px solid #1976d2"
                          : "1px solid #e0e0e0",
                      bgcolor:
                        form.pet === pet.id ? "#f0f7ff" : "white",
                    }}
                    onClick={() =>
                      setForm({ ...form, pet: pet.id })
                    }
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

          <TextField
            multiline
            minRows={4}
            fullWidth
            label="Περιγραφή"
            name="description"
            value={form.description}
            onChange={handleChange}
            disabled={isReadOnly}
          />

          {status === "draft" ? (
            <Stack direction="row" spacing={2} justifyContent="space-between">
              <Button
                color="error"
                variant="contained"
                onClick={handleClear}
              >
                Καθαρισμός
              </Button>

              <Stack direction="row" spacing={2}>
                <Button
                  variant="contained"
                  onClick={() => submitOwnerReport("draft")}
                >
                  Προσωρινή αποθήκευση
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  disabled={!form.type || !form.pet}
                  onClick={() => setConfirmOpen(true)}
                >
                  Υποβολή
                </Button>
              </Stack>
            </Stack>
          ) : (
            <Typography color="text.secondary">
              Η δήλωση έχει υποβληθεί οριστικά.
            </Typography>
          )}
        </Stack>
      </Paper>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Οριστική υποβολή</DialogTitle>
        <DialogContent>
          Δεν θα μπορείτε να επεξεργαστείτε τη δήλωση.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Ακύρωση</Button>
          <Button variant="contained" onClick={handleFinalSubmit}>
            Επιβεβαίωση
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
