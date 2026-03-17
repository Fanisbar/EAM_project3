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
  DialogContentText,
  IconButton
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation.js";
import DeleteIcon from "@mui/icons-material/Delete";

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

  // --- STATES ΓΙΑ ΠΡΟΧΕΙΡΑ ---
  const [drafts, setDrafts] = useState([]);
  const [isDraft, setIsDraft] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // --- ΦΟΡΤΩΣΗ ΠΡΟΧΕΙΡΩΝ ---
  const loadDrafts = () => {
    fetch(`http://localhost:5000/event_reports?ownerId=${ownerId}&status=draft`)
      .then((res) => res.json())
      .then((data) => setDrafts(data));
  };

  useEffect(() => {
    fetch(`http://localhost:5000/pets?ownerId=${ownerId}`)
      .then((res) => res.json())
      .then((data) => {
        setPets(data);
        if (data.length > 0) {
          setForm((prev) => ({ ...prev, pet: data[0].id }));
        }
      });
    loadDrafts();
  }, [ownerId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setEditingId(null);
    setForm({
      type: "", date: "", time: "", location: "", pet: pets.length > 0 ? pets[0].id : "", description: "",
    });
  };

  const editDraft = (draft) => {
    setEditingId(draft.id);
    setForm({
      type: draft.type || "",
      date: draft.date || "", time: draft.time || "",
      location: draft.location || "", pet: draft.pet || "",
      description: draft.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteDraft = async (draftId) => {
    if (!window.confirm("Είστε σίγουροι ότι θέλετε να διαγράψετε αυτό το πρόχειρο;")) return;
    try {
      const res = await fetch(`http://localhost:5000/event_reports/${draftId}`, { method: "DELETE" });
      if (res.ok) {
        loadDrafts();
        if (editingId === draftId) handleClear();
      }
    } catch (error) { console.error("Σφάλμα διαγραφής:", error); }
  };

  const submitReport = async (statusType) => {
    if (!form.pet || !form.type) {
      alert("Παρακαλώ συμπληρώστε το κατοικίδιο και τον τύπο δήλωσης.");
      return;
    }

    const payload = {
      ...form,
      ownerId,
      status: statusType,
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId 
      ? `http://localhost:5000/event_reports/${editingId}`
      : "http://localhost:5000/event_reports";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsDraft(statusType === "draft");
        setOpenSuccessDialog(true);
        setConfirmOpen(false);
        loadDrafts();
        handleClear();
      } else {
        alert("Σφάλμα κατά την αποθήκευση.");
      }
    } catch (error) {
      console.error("Σφάλμα:", error);
    }
  };

  const handleGoHome = () => {
    setOpenSuccessDialog(false);
    navigate("/owner");
  };

  const eventTypeLabels = {
    loss: "Απώλεια",
    found: "Εύρεση",
    transfer: "Μεταβίβαση",
    adoption: "Υιοθεσία",
    foster: "Αναδοχή"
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
                  onClick={() => submitReport("draft")}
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

      {/* ΛΙΣΤΑ ΠΡΟΧΕΙΡΩΝ */}
      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
          Πρόχειρες Δηλώσεις Συμβάντων
        </Typography>
        <Stack spacing={2}>
          {drafts.map((d) => {
            // Βρίσκουμε ποιο κατοικίδιο αφορά το πρόχειρο
            const draftPet = pets.find((p) => p.id === d.pet);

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
                      {eventTypeLabels[d.type] || "Χωρίς τύπο"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {d.date || "Χωρίς ημερομηνία"} • {draftPet ? draftPet.name : "Άγνωστο κατοικίδιο"}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} alignItems="center">
                    <Button variant="outlined" onClick={() => editDraft(d)}>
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
            );
          })}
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
          <Button variant="contained" color="secondary" onClick={() => submitReport("submitted")}>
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
        <DialogTitle sx={{ fontWeight: 'bold', color: isDraft ? 'primary.main' : 'success.main', textAlign: 'center', fontSize: '1.5rem' }}>
          {isDraft ? "Προσωρινή Αποθήκευση" : "Επιτυχής Υποβολή!"}
        </DialogTitle>
        
        <DialogContent>
          <DialogContentText sx={{ color: 'text.primary', textAlign: 'center', fontSize: '1.1rem', py: 2 }}>
            {isDraft ? (
              <>
                Η δήλωση αποθηκεύτηκε στα πρόχειρα.<br />
                Μπορείτε να την επεξεργαστείτε αργότερα.
              </>
            ) : (
              <>
                Η δήλωσή σας καταχωρήθηκε επιτυχώς.<br />
                Ευχαριστούμε για την ενημέρωση.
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
            onClick={handleGoHome} 
            variant="contained" 
            color="secondary"
            sx={{ borderRadius: 2, px: 3, color: 'white' }}
          >
            Επιστροφή
          </Button>
          )}
        </DialogActions>
      </Dialog>

    </Box>
  );
}
