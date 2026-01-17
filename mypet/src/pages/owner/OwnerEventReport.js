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
  DialogContentText
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation.js";

export default function OwnerEventReport() {
  const navigate = useNavigate();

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

  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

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
  setOpenSuccessDialog(true);
};

  const handleGoHome = () => {
    setOpenSuccessDialog(false);
    navigate("/owner");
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

      {/* CONFIRM DIALOG */}
      <Dialog 
        open={confirmOpen} 
        onClose={() => setConfirmOpen(false)}
        PaperProps={{ sx: { borderRadius: 3, padding: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
          Οριστική υποβολή
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Δεν θα μπορείτε να επεξεργαστείτε τη δήλωση μετά την υποβολή.<br/>
            Είστε σίγουρος/η;
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>
            Ακύρωση
          </Button>
          <Button variant="contained" color="secondary" onClick={handleFinalSubmit}>
            Επιβεβαίωση
          </Button>
        </DialogActions>
      </Dialog>

      {/* SUCCESS DIALOG */}
      <Dialog
        open={openSuccessDialog}
        onClose={() => setOpenSuccessDialog(false)}
        slotProps={{
            backdrop: {
              sx: {
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                backdropFilter: 'blur(4px)',
              },
            },
        }}
        PaperProps={{
            sx: {
                borderRadius: 3,
                padding: 1,
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                minWidth: '400px'
            }
        }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', color: 'success.main', textAlign: 'center', fontSize: '1.5rem' }}>
          Επιτυχής Υποβολή!
        </DialogTitle>
        
        <DialogContent>
          <DialogContentText sx={{ color: 'text.primary', textAlign: 'center', fontSize: '1.1rem', py: 2 }}>
            Η δήλωσή σας καταχωρήθηκε επιτυχώς.<br />
            Ευχαριστούμε για την ενημέρωση.
          </DialogContentText>
        </DialogContent>
        
        <DialogActions sx={{ p: 2, justifyContent: 'center', gap: 2 }}>
          <Button 
            onClick={() => setOpenSuccessDialog(false)} 
            variant="outlined" 
            color="primary"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Κλείσιμο
          </Button>

          <Button 
            onClick={handleGoHome} 
            variant="contained" 
            color="secondary"
            sx={{ borderRadius: 2, px: 3, color: 'white' }}
          >
            Επιστροφή
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
