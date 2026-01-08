import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Breadcrumbs,
  Link,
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
  DialogActions
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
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
      {/* TITLE */}
      <Typography variant="h2" sx={{ mb: 1 }}>
        Προφίλ
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Στοιχεία κτηνιάτρου
      </Typography>

      {/* CONTENT */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
        {/* ACCOUNT */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Στοιχεία λογαριασμού
            </Typography>

            <Stack spacing={2}>
              <Field label="Ονοματεπώνυμο" value={fullName || "—"} />
              <Field label="Email" value={user.email || "—"} />
              <Field label="Χρόνια εμπειρίας" value={user.experienceYears || "—"} />
              <Field label="ΑΦΜ" value={user.afm || "—"} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Button variant="contained">Επεξεργασία</Button>
          </CardContent>
        </Card>

        {/* CLINIC */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Στοιχεία ιατρείου
            </Typography>

            <Stack spacing={2}>
              <Field label="Διεύθυνση ιατρείου" value={clinicAddress || "—"} />
              <Field label="Τηλέφωνο εργασίας" value={user.workPhone || "—"} />
              <Field label="Προσωπικό τηλέφωνο" value={user.personalPhone || "—"} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Button variant="contained">Επεξεργασία</Button>
          </CardContent>
        </Card>
      </Stack>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4, mb: 4 }}>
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
        PaperProps={{
            sx: {
                borderRadius: 3,
                padding: 1,
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
            }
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
        bgcolor: "#ead7d7",
        px: 2,
        py: 1.2,
        borderRadius: 1,
      }}
    >
      <Typography variant="caption" fontWeight={600}>
        {label}
      </Typography>
      <Typography>{value}</Typography>
    </Box>
  );
}
