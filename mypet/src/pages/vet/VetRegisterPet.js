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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Divider
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation";

const API_URL = "http://localhost:5000";

export default function VetRegisterPet() {
  const navigate = useNavigate();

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
  const [loading, setLoading] = useState(false);

  // State για το Dialog Επιτυχίας
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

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
  };

  const handleSubmit = async () => {
    setError("");
    if (
        !form.microchip.trim() ||
        !form.species || 
        !form.gender || 
        !form.ownerAfm.trim()
    ) {
        setError("Παρακαλώ συμπληρώστε όλα τα υποχρεωτικά πεδία (*).");
        return;
    }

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

      setOpenSuccessDialog(true);
      handleClear();
    } catch {
      setError("Σφάλμα κατά την καταχώριση. Προσπαθήστε ξανά.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoToMedical = () => {
    setOpenSuccessDialog(false);
    navigate("/vet/medical-records");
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
                
                <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                  <TextField
                    required
                    fullWidth
                    label="Κωδικός μικροτσίπ"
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
                    label="Είδος κατοικιδίου"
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
                    label="Φύλο"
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
                    label="ΑΦΜ ιδιοκτήτη"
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
          Επιτυχής Καταχώριση!
        </DialogTitle>
        
        <DialogContent>
          <DialogContentText sx={{ color: 'text.primary', textAlign: 'center', fontSize: '1.1rem', py: 2 }}>
            <Typography sx={{fontSize:"17px"}}>
              Το νέο κατοικίδιο καταχωρήθηκε επιτυχώς και μπορείτε<br/>να το δείτε στα ιατρικά ζώων.
            </Typography>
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
            onClick={handleGoToMedical} 
            variant="contained" 
            color="secondary"
            sx={{ borderRadius: 2, px: 3, color: 'white' }}
          >
            Ιατρικά ζώων
          </Button>
        </DialogActions>
      </Dialog>
      
    </Box>
  );
}
