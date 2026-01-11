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
  Chip,
  TextField
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation.js";

const API_BASE = "http://localhost:5000/users";

export default function OwnerProfile() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [editingSection, setEditingSection] = useState(null); // 'personal', 'address' or null
  const [formData, setFormData] = useState({});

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
        if (data.role !== "owner") {
          throw new Error();
        }
        setUser(data);
        setFormData(data); 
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

  // --- Editing Handlers ---
  const handleEditStart = (section) => {
    setFormData(user);
    setEditingSection(section);
  };

  const handleEditCancel = () => {
    setFormData(user);
    setEditingSection(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
        const res = await fetch(`${API_BASE}/${userId}`, {
            method: "PUT", 
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        if (res.ok) {
            const updatedUser = await res.json();
            setUser(updatedUser);
            setEditingSection(null);
            alert("Το προφίλ ενημερώθηκε!");
        } else {
            alert("Σφάλμα αποθήκευσης.");
        }
    } catch (err) {
        alert("Σφάλμα σύνδεσης.");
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
        Αδυναμία φόρτωσης στοιχείων χρήστη
      </Alert>
    );
  }

  const fullName = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  const fullAddress = `${user.address ?? ""}, ${user.city ?? ""}, ${user.country ?? ""} ${user.zip ?? ""}`;

  return (
    <Box>
      <Navigation
          backLabel="Επιστροφή"
          backPath="/"
          crumbs={[{ label: "Αρχική", path: "/" }, { label: "Ιδιοκτήτης", path: "/owner" }, { label: "Προφίλ" }]}
      />
      
      {/* --- HEADER --- */}
      <Box sx={{ mb: 5, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
        
        <Box>
            <Typography variant="h2" fontWeight="bold" sx={{ mb: 1 }}>
                {fullName}
            </Typography>
            
            <Chip 
              label="Ιδιοκτήτης" 
              color="primary" 
              sx={{ mb: 2, fontSize: '1rem', fontWeight: 500 }} 
            />

            <Box sx={{ mt: 1, maxWidth: '600px' }}>
                {editingSection === 'personal' ? (
                     <TextField 
                        fullWidth
                        multiline
                        rows={3}
                        label="Βιογραφικό"
                        name="bio"
                        value={formData.bio || ""}
                        onChange={handleInputChange}
                        sx={{ bgcolor: 'white' }}
                     />
                ) : (
                    user.bio && (
                        <Box sx={{ 
                            bgcolor: '#f5f5f5', 
                            p: 2, 
                            borderRadius: 2, 
                            borderLeft: '4px solid #1976d2', 
                        }}>
                            <Typography variant="body1" fontStyle="italic" color="text.secondary">
                                "{user.bio}"
                            </Typography>
                        </Box>
                    )
                )}
            </Box>
        </Box>
      </Box>

      <Typography color="text.secondary" sx={{ mb: 2, fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.85rem' }}>
            Στοιχεια Λογαριασμου
      </Typography>

      {/* CONTENT STACK */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems="flex-start">
        {/* CARD 1 */}
        <Card sx={{ flex: 1, boxShadow: 3, borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 3, color: 'primary.main' }}>
              Προσωπικά στοιχεία
            </Typography>

            <Stack spacing={2}>
                <Stack direction="row" spacing={2}>
                    <EditableField label="Όνομα" name="firstName" value={formData.firstName} onChange={handleInputChange} isEditing={editingSection === 'personal'} />
                    <EditableField label="Επώνυμο" name="lastName" value={formData.lastName} onChange={handleInputChange} isEditing={editingSection === 'personal'} />
                </Stack>
              <EditableField label="Email" name="email" value={formData.email} onChange={handleInputChange} isEditing={editingSection === 'personal'} />
              <EditableField label="Τηλέφωνο" name="phone" value={formData.phone} onChange={handleInputChange} isEditing={editingSection === 'personal'} />
            </Stack>

            <Divider sx={{ my: 3 }} />

            {/* Buttons Card 1 */}
            {editingSection === 'personal' ? (
                <Stack direction="row" spacing={2} justifyContent="flex-end">
                    <Button variant="outlined" color="error" onClick={handleEditCancel}>
                        Ακύρωση
                    </Button>
                    <Button variant="contained" color="success" onClick={handleSave}>
                        Αποθήκευση
                    </Button>
                </Stack>
            ) : (
                editingSection === null && (
                    <Button variant="outlined" fullWidth onClick={() => handleEditStart('personal')}>
                        Επεξεργασία
                    </Button>
                )
            )}
          </CardContent>
        </Card>

        {/* CARD 2 */}
        <Card sx={{ flex: 1, boxShadow: 3, borderRadius: 3, width: '100%' }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 3, color: 'primary.main' }}>
              Διεύθυνση κατοικίας
            </Typography>

            <Stack spacing={2}>
                {editingSection === 'address' ? (
                    <>
                        <EditableField label="Οδός & Αριθμός" name="address" value={formData.address} onChange={handleInputChange} isEditing={true} />
                        <Stack direction="row" spacing={2}>
                             <EditableField label="Πόλη" name="city" value={formData.city} onChange={handleInputChange} isEditing={true} />
                             <EditableField label="Τ.Κ." name="zip" value={formData.zip} onChange={handleInputChange} isEditing={true} />
                        </Stack>
                    </>
                ) : (
                    <>
                         <EditableField label="Οδός & Αριθμός" value={user.address || "—"} isEditing={false} />
                         <EditableField label="Πλήρης Διεύθυνση" value={fullAddress} isEditing={false} />
                    </>
                )}
            </Stack>

            <Divider sx={{ my: 3 }} />

            {/* Buttons Card 2 */}
            {editingSection === 'address' ? (
                <Stack direction="row" spacing={2} justifyContent="flex-end">
                    <Button variant="outlined" color="error" onClick={handleEditCancel}>
                        Ακύρωση
                    </Button>
                    <Button variant="contained" color="success" onClick={handleSave}>
                        Αποθήκευση
                    </Button>
                </Stack>
            ) : (
                editingSection === null && (
                    <Button variant="outlined" fullWidth onClick={() => handleEditStart('address')}>
                        Επεξεργασία
                    </Button>
                )
            )}
          </CardContent>
        </Card>
      </Stack>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4, mb: 4 }}>
        <Button 
          variant="contained" 
          color="error"
          onClick={handleClickDelete}
          sx={{ fontWeight: 'bold' }}
        >
          Διαγραφή λογαριασμού
        </Button>
      </Box>

      {/* DIALOG */}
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

function EditableField({ label, value, name, onChange, isEditing }) {
  if (isEditing) {
    return (
        <TextField 
            label={label}
            name={name}
            value={value || ""}
            onChange={onChange}
            fullWidth
            variant="outlined"
            sx={{ bgcolor: 'white', px: 2, py: 1.5 }}
        />
    );
  }
  
  return (
    <Box
      sx={{
        bgcolor: "#f5f5f5",
        px: 2,
        py: 1.5,
        borderRadius: 2,
        border: '1px solid #eee',
        width: '100%'
      }}
    >
      <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={500} color="text.primary" sx={{ minHeight: '24px' }}>
        {value || "—"}
      </Typography>
    </Box>
  );
}