import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Divider,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Avatar,
  Chip
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation.js";

const API_BASE = "http://localhost:5000/users";

export default function VetProfile() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  
  const handleClickDelete = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleConfirmDelete = async () => {
    try {
      const res = await fetch(`${API_BASE}/${userId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        localStorage.clear();
        alert("Ο λογαριασμός διαγράφηκε.");
        navigate("/");
      }
      else {
        alert("Σφάλμα κατά τη διαγραφή.");
      }
    }
    catch (err) {
      alert("Σφάλμα σύνδεσης.");
    }
    finally {
      setOpenDialog(false);
    }
  };

  useEffect(() => {
    if (!userId) {
      setError(true);
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.role !== "vet") {
          throw new Error();
        }
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [userId]);

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Είστε σίγουρος ότι θέλετε να διαγράψετε οριστικά τον λογαριασμό σας;"
    );

    if (confirmDelete) {
      try {
        const res = await fetch(`${API_BASE}/${userId}`, {
          method: "DELETE",
        });

        if (res.ok) {
          localStorage.clear();
          alert("Ο λογαριασμός σας διαγράφηκε.");
          navigate("/");
        } else {
          alert("Σφάλμα κατά τη διαγραφή.");
        }
      } catch (err) {
        alert("Σφάλμα σύνδεσης.");
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !user) {
    return (
      <Alert severity="error">
        Αδυναμία φόρτωσης στοιχείων κτηνιάτρου
      </Alert>
    );
  }

  const fullName = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  const clinicAddress = `${user.clinicAddress ?? ""}, ${user.clinicCity ?? ""}, ${user.clinicCountry ?? ""} ${user.clinicZip ?? ""}`;

  return (
    <Box>
      <Navigation
          backLabel="Επιστροφή"
          backPath="/"
          crumbs={[{ label: "Αρχική", path: "/" }, { label: "Κτηνίατρος", path: "/vet" }, { label: "Προφίλ" }]}
      />
      
      {/* --- HEADER --- */}
      <Box sx={{ mb: 5, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
        <Avatar 
            src={user.image} 
            alt={fullName}
            sx={{ width: 120, height: 120, boxShadow: 3, border: '4px solid white' }}
        />
        
        <Box>
            <Typography variant="h2" fontWeight="bold" sx={{ mb: 1 }}>
                {fullName}
            </Typography>
            
            {user.specialty && (
                <Chip label={user.specialty} color="primary" sx={{ mb: 2, fontSize: '1rem', fontWeight: 500 }} />
            )}

            {user.bio && (
                <Box sx={{ 
                    bgcolor: '#f5f5f5', 
                    p: 2, 
                    borderRadius: 2, 
                    borderLeft: '4px solid #1976d2',
                    maxWidth: '600px'
                }}>
                    <Typography variant="body1" fontStyle="italic" color="text.secondary">
                        "{user.bio}"
                    </Typography>
                </Box>
            )}
        </Box>
      </Box>

      <Typography color="text.secondary" sx={{ mb: 2, fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem' }}>
        Αναλυτικα Στοιχεια
      </Typography>

      {/* CONTENT STACK */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems="flex-start">
        {/* CARD 1 */}
        <Card sx={{ flex: 1, boxShadow: 3, borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 3, color: 'primary.main' }}>
              Στοιχεία λογαριασμού
            </Typography>

            <Stack spacing={2}>
              <Field label="Ονοματεπώνυμο" value={fullName || "—"} />
              <Field label="Email" value={user.email || "—"} />
              <Field label="Ειδικότητα" value={user.specialty || "—"} />
              <Field label="Χρόνια εμπειρίας" value={user.experienceYears || "—"} />
              <Field label="ΑΦΜ" value={user.afm || "—"} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Button variant="outlined" fullWidth>Επεξεργασία</Button>
          </CardContent>
        </Card>

        {/* CARD 2 */}
        <Card sx={{ flex: 1, boxShadow: 3, borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 3, color: 'primary.main' }}>
              Στοιχεία ιατρείου
            </Typography>

            <Stack spacing={2}>
              <Field label="Διεύθυνση ιατρείου" value={clinicAddress} />
              <Field label="Τηλέφωνο εργασίας" value={user.workPhone || "—"} />
              <Field label="Προσωπικό τηλέφωνο" value={user.personalPhone || "—"} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Button variant="outlined" fullWidth>Επεξεργασία</Button>
          </CardContent>
        </Card>
      </Stack>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: -14, mb: 17 }}>
        <Button 
          variant="contained" 
          color="error"
          onClick={handleClickDelete}
        >
          Διαγραφή λογαριασμού
        </Button>
      </Box>
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        // blur background effect
        slotProps={{
            backdrop: {
              sx: {
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                backdropFilter: 'blur(4px)',
              },
            },
          }}
      >
        <DialogTitle sx={{ fontWeight: 'bold', color: 'error.main', textAlign: 'center' }}>
          Διαγραφή Λογαριασμού
        </DialogTitle>
        
        <DialogContent>
          <DialogContentText sx={{ color: 'text.primary' }}>
            Είστε σίγουρος ότι θέλετε να διαγράψετε οριστικά τον λογαριασμό σας; 
            <br /><br />
            <strong>Προσοχή:</strong> Αυτή η ενέργεια δεν μπορεί να αναιρεθεί και θα χαθούν όλα τα δεδομένα σας.
          </DialogContentText>
        </DialogContent>
        
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button 
            onClick={handleCloseDialog} 
            variant="outlined" 
            color="primary"
            sx={{ borderRadius: 2 }}
          >
            Ακύρωση
          </Button>
          <Button 
            onClick={handleConfirmDelete} 
            variant="contained" 
            color="error" 
            autoFocus
            sx={{ borderRadius: 2 }}
          >
            Ναι, Διαγραφή
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function Field({ label, value }) {
  return (
    <Box
      sx={{
        bgcolor: "#f5f5f5",
        px: 2,
        py: 1.5,
        borderRadius: 2,
        border: '1px solid #eee'
      }}
    >
      <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={500} color="text.primary">
        {value}
      </Typography>
    </Box>
  );
}
