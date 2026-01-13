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
  DialogContentText
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation";

export default function VetEventReport() {
  const navigate = useNavigate();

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

  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmitFinal = () => {
    setConfirmOpen(false);
    setStatus("submitted");
    
    setOpenSuccessDialog(true);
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
            <Typography sx={{ fontSize: "17px" }}>
              Η δήλωση συμβάντος υποβλήθηκε οριστικά.<br />
              Τα στοιχεία ενημερώθηκαν επιτυχώς.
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
