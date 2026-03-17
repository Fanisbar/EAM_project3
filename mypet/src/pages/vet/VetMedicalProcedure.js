import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Stack,
  Paper,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Avatar,
  Alert,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation";
import DeleteIcon from "@mui/icons-material/Delete";

export default function VetMedicalProcedure() {
  const navigate = useNavigate();

  const vetId = localStorage.getItem("userId");

  const [form, setForm] = useState({
    procedureType: "",
    petId: "",
    date: "",
    notes: "",
  });

  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState("");
  const [drafts, setDrafts] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [isDraft, setIsDraft] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/pets")
      .then((res) => res.json())
      .then((data) => setPets(data));
  }, []);

  const loadDrafts = () => {
    fetch(
      `http://localhost:5000/medical_records?vetId=${vetId}&status=draft`
    )
      .then((res) => res.json())
      .then((data) => setDrafts(data));
  };

  useEffect(() => {
    loadDrafts();
  }, [vetId]);

  const filteredPets = pets.filter(
    (pet) =>
      pet.microchip?.includes(search) ||
      pet.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setEditingId(null);
    setForm({
      procedureType: "",
      petId: "",
      date: "",
      notes: "",
    });
    setSearch("");
  };

  const submitRecord = async (status) => {
    if (!form.procedureType || !form.petId || !form.date) return;

    setLoading(true);

    const recordId = editingId || `mr_${Date.now()}`;

    const payload = {
      id: `mr_${Date.now()}`,
      petId: form.petId,
      vetId,
      date: form.date,
      type: form.procedureType,
      description: form.procedureType,
      notes: form.notes,
      status,
      createdAt: new Date().toISOString(),
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId 
      ? `http://localhost:5000/medical_records/${editingId}`
      : "http://localhost:5000/medical_records";

    try {
      const res = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsDraft(status === "draft");
        setOpenSuccessDialog(true);
        
        setForm({ procedureType: "", petId: "", date: "", notes: "" });
        setEditingId(null);
        setSearch("");
        loadDrafts();
      } else {
        alert("Σφάλμα κατά την αποθήκευση.");
      }
    } catch (error) {
      console.error(error);
      alert("Σφάλμα σύνδεσης.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoToMedical = () => {
    setOpenSuccessDialog(false);
    navigate("/vet/medical-records");
  };

  const editDraft = (draft) => {
    setEditingId(draft.id);
    setForm({
      procedureType: draft.type,
      petId: draft.petId,
      date: draft.date,
      notes: draft.notes || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteDraft = async (draftId) => {
    if (!window.confirm("Είστε σίγουροι ότι θέλετε να διαγράψετε αυτό το πρόχειρο;")) return;

    try {
      const res = await fetch(`http://localhost:5000/medical_records/${draftId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        loadDrafts(); 
        
        if (editingId === draftId) {
          handleClear();
        }
      } else {
        alert("Αποτυχία διαγραφής πρόχειρου.");
      }
    } catch (error) {
      console.error("Σφάλμα κατά τη διαγραφή:", error);
      alert("Σφάλμα σύνδεσης.");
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
          { label: "Ιατρικές πράξεις" },
        ]}
      />

      <Typography variant="h2" sx={{ mb: 3 }}>
        Νέα ιατρική πράξη σε κατοικίδιο
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 5 }}>
        <Stack spacing={4}>
          <TextField
            select
            label="Ιατρική πράξη"
            name="procedureType"
            value={form.procedureType}
            onChange={handleChange}
            required
          >
            <MenuItem value="Εμβολιασμός">Εμβολιασμός</MenuItem>
            <MenuItem value="Στείρωση">Στείρωση</MenuItem>
            <MenuItem value="Χειρουργείο">Χειρουργείο</MenuItem>
            <MenuItem value="Γέννηση">Γέννηση</MenuItem>
            <MenuItem value="Γενικός έλεγχος">Γενικός έλεγχος</MenuItem>
          </TextField>

          <TextField
            label="Αναζήτηση με όνομα ή microchip"
            value={search}
            required
            onChange={(e) => setSearch(e.target.value)}
          />

          <FormControl>
            <RadioGroup
              value={form.petId}
              onChange={(e) =>
                setForm({ ...form, petId: e.target.value })
              }
            >
              {filteredPets.map((pet) => (
                <Paper
                  key={pet.id}
                  variant="outlined"
                  sx={{
                    mb: 2,
                    p: 2,
                    cursor: "pointer",
                    border:
                      form.petId === pet.id
                        ? "2px solid #1976d2"
                        : "1px solid #e0e0e0",
                  }}
                  onClick={() =>
                    setForm({ ...form, petId: pet.id })
                  }
                >
                  <FormControlLabel
                    value={pet.id}
                    control={<Radio />}
                    label={
                      <Box sx={{ display: "flex", gap: 2 }}>
                        <Avatar src={pet.image}>
                          {!pet.image && pet.name[0]}
                        </Avatar>
                        <Box>
                          <Typography fontWeight="bold">
                            {pet.name}
                          </Typography>
                          <Typography variant="body2">
                            {pet.type} • {pet.microchip}
                          </Typography>
                        </Box>
                      </Box>
                    }
                    sx={{ m: 0 }}
                  />
                </Paper>
              ))}
            </RadioGroup>
          </FormControl>

          <TextField
            type="date"
            name="date"
            label="Ημερομηνία"
            InputLabelProps={{ shrink: true }}
            value={form.date}
            onChange={handleChange}
            required
          />

          <TextField
            multiline
            minRows={4}
            label="Παρατηρήσεις"
            name="notes"
            value={form.notes}
            onChange={handleChange}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            spacing={2}
          >
            <Button
              color="error"
              variant="contained"
              onClick={handleClear}
              disabled={loading}
            >
              Καθαρισμός όλων
            </Button>

            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                onClick={() => submitRecord("draft")}
                disabled={loading}
              >
                Προσωρινή αποθήκευση
              </Button>
              <Button
                variant="contained"
                color="secondary"
                disabled={!form.petId || !form.procedureType || !form.date}
                onClick={() => submitRecord("submitted")}
              >
                Επιβεβαίωση & καταχώριση
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Πρόχειρες ιατρικές πράξεις
        </Typography>

        {drafts.length === 0 ? (
          <Typography color="text.secondary">
            Δεν υπάρχουν πρόχειρες καταχωρίσεις.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {drafts.map((d) => {
              const draftPet = pets.find((p) => p.id === d.petId); // Βρίσκουμε το ζώο
              return (
                <Paper key={d.id} variant="outlined" sx={{ p: 2 }}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={2}
                  >
                    <Box>
                      <Typography fontWeight="bold">
                        {d.type}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {d.date} • {draftPet ? draftPet.name : "Άγνωστο κατοικίδιο"}
                      </Typography>
                    </Box>

                    <Stack direction="row" spacing={1} alignItems="center">
                      <Button
                        variant="outlined"
                        onClick={() => editDraft(d)}
                      >
                        Συνέχεια επεξεργασίας
                      </Button>
                      <IconButton 
                        color="error" 
                        onClick={() => deleteDraft(d.id)}
                        title="Διαγραφή πρόχειρου"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Paper>
              )
            })}
          </Stack>
        )}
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
        <DialogTitle sx={{ fontWeight: 'bold', color: isDraft ? 'primary.main' : 'success.main', textAlign: 'center', fontSize: '1.5rem' }}>
          {isDraft ? "Προσωρινή Αποθήκευση" : "Επιτυχής Καταχώριση!"}
        </DialogTitle>
        
        <DialogContent>
          <DialogContentText sx={{ color: 'primary', textAlign: 'center', fontSize: '1.1rem', py: 2 }}>
            {isDraft ? (
              <>
                Η εγγραφή αποθηκεύτηκε στα πρόχειρα.<br />
                Μπορείτε να τη συνεχίσετε αργότερα.
              </>
            ) : (
              <>
                Η ιατρική πράξη καταχωρήθηκε επιτυχώς.<br />
                Το ιστορικό του ζώου ενημερώθηκε.
              </>
            )}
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
          {!isDraft && (
            <Button 
                onClick={handleGoToMedical} 
                variant="contained" 
                color="secondary"
                sx={{ borderRadius: 2, px: 3, color: 'white' }}
            >
                Ιατρικά ζώων
            </Button>
          )}
        </DialogActions>
      </Dialog>

    </Box>
  );
}
