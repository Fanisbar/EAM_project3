import { useState, useEffect } from "react";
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
  DialogContentText,
  IconButton
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation";
import DeleteIcon from "@mui/icons-material/Delete";

export default function VetEventReport() {
  const navigate = useNavigate();
  const vetId = localStorage.getItem("userId"); // Προσθήκη vetId

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  
  // --- ΝΕΑ STATES ΓΙΑ ΠΡΟΧΕΙΡΑ ---
  const [drafts, setDrafts] = useState([]);
  const [isDraft, setIsDraft] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    microchip: "", species: "", gender: "", name: "",
    birthDate: "", eventType: "", eventDate: "", eventTime: "",
    location: "", description: "",
  });

  // --- ΦΟΡΤΩΣΗ ΠΡΟΧΕΙΡΩΝ ---
  const loadDrafts = () => {
    fetch(`http://localhost:5000/event_reports?vetId=${vetId}&status=draft`)
      .then((res) => res.json())
      .then((data) => setDrafts(data))
      .catch(err => console.error("Error loading drafts", err));
  };

  useEffect(() => {
    if (vetId) loadDrafts();
  }, [vetId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // --- ΚΑΘΑΡΙΣΜΟΣ ΦΟΡΜΑΣ ---
  const handleClear = () => {
    setEditingId(null);
    setForm({
      microchip: "", species: "", gender: "", name: "",
      birthDate: "", eventType: "", eventDate: "", eventTime: "",
      location: "", description: "",
    });
  };

  // --- ΕΠΕΞΕΡΓΑΣΙΑ ΠΡΟΧΕΙΡΟΥ ---
  const editDraft = (draft) => {
    setEditingId(draft.id);
    setForm({
      microchip: draft.microchip || "", species: draft.species || "", gender: draft.gender || "",
      name: draft.name || "", birthDate: draft.birthDate || "", eventType: draft.eventType || "",
      eventDate: draft.eventDate || "", eventTime: draft.eventTime || "",
      location: draft.location || "", description: draft.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- ΔΙΑΓΡΑΦΗ ΠΡΟΧΕΙΡΟΥ ---
  const deleteDraft = async (draftId) => {
    if (!window.confirm("Είστε σίγουροι ότι θέλετε να διαγράψετε αυτό το πρόχειρο;")) return;

    try {
      const res = await fetch(`http://localhost:5000/event_reports/${draftId}`, {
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

  const submitReport = async (saveStatus) => {
    if (!form.microchip || !form.eventType) return;

    const reportId = editingId || `er_${Date.now()}`;
    const payload = {
      id: reportId,
      vetId,
      ...form,
      status: saveStatus,
      createdAt: new Date().toISOString(),
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId 
      ? `http://localhost:5000/event_reports/${editingId}`
      : "http://localhost:5000/event_reports";

    try {
      const res = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsDraft(saveStatus === "draft");
        setOpenSuccessDialog(true);
        if (saveStatus === "submitted") setConfirmOpen(false);
        
        handleClear();
        loadDrafts();
      } else {
        alert("Σφάλμα κατά την αποθήκευση.");
      }
    } catch (error) {
      console.error(error);
      alert("Σφάλμα σύνδεσης.");
    }
  };

  const handleGoToMedical = () => {
    setOpenSuccessDialog(false);
    navigate("/vet/medical-records");
  };

  return (
    <Box sx={{ paddingTop: "" }}>
      <Navigation
        backLabel="Επιστροφή"
        backPath="/vet"
        crumbs={[
          { label: "Αρχική", path: "/" },
          { label: "Κτηνίατρος", path: "/vet" },
          { label: "Δηλώσεις συμβάντων" },
        ]}
      />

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
              />

              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <TextField
                  select
                  fullWidth
                  label="Είδος κατοικιδίου"
                  name="species"
                  value={form.species}
                  onChange={handleChange}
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
                />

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
                />

                <TextField
                  fullWidth
                  type="time"
                  label="Ώρα"
                  name="eventTime"
                  InputLabelProps={{ shrink: true }}
                  value={form.eventTime}
                  onChange={handleChange}
                />
              </Stack>

              <TextField
                label="Τοποθεσία / Διεύθυνση"
                name="location"
                value={form.location}
                onChange={handleChange}
              />

              <TextField
                multiline
                minRows={4}
                label="Περιγραφή συμβάντος"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </Stack>
          </Box>

          {/* ============================= */}
          {/* ACTIONS */}
          {/* ============================= */}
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
                  microchip: "", species: "", gender: "", name: "",
                  birthDate: "", eventType: "", eventDate: "", eventTime: "",
                  location: "", description: "",
                })
              }
            >
              Καθαρισμός όλων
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
                onClick={() => setConfirmOpen(true)}
              >
                Οριστική υποβολή
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Paper>

      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Πρόχειρες δηλώσεις συμβάντων
        </Typography>
        {drafts.length === 0 ? (
          <Typography color="text.secondary">
            Δεν υπάρχουν πρόχειρες καταχωρίσεις.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {drafts.map((d) => (
              <Paper key={d.id} variant="outlined" sx={{ p: 2 }}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={2}
                >
                  <Box>
                    <Typography fontWeight="bold">
                      {d.eventType || "Χωρίς τύπο"} - Microchip: {d.microchip}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {d.eventDate || "Χωρίς ημερομηνία"}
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
            ))}
          </Stack>
        )}
      </Paper>

      {/* CONFIRM DIALOG */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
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
        <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
          Οριστική υποβολή
        </DialogTitle>
        <DialogContent>
          Μετά την οριστική υποβολή δεν θα μπορείτε να επεξεργαστείτε τα στοιχεία.
          Είστε σίγουρος/η;
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>
            Ακύρωση
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => submitReport("submitted")}
          >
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
                Η δήλωση συμβάντος αποθηκεύτηκε στα πρόχειρα.<br />
                Μπορείτε να την επεξεργαστείτε αργότερα.
              </>
            ) : (
              <>
                Η δήλωση συμβάντος υποβλήθηκε οριστικά.<br />
                Τα στοιχεία ενημερώθηκαν επιτυχώς.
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
