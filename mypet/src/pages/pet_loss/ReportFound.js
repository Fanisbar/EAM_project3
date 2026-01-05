import React, { useState } from 'react';
import Header from '../../components/Header.js';
import Navigation from "../../components/Navigation.js";
import { useNavigate } from "react-router-dom";
import {
    Typography,
    Container,
    Box,
    TextField,
    Button,
    Dialog,
    DialogContent,
    DialogActions,
    Grid,
    MenuItem,
    Paper
} from "@mui/material";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';

const animalTypes = ["Σκύλος", "Γάτα", "Κουνέλι", "Πτηνό", "Άλλο"];
const genders = ["Αρσενικό", "Θηλυκό", "Άγνωστο"];

function ReportFound() {
    const navigate = useNavigate();

    const initialFormState = {
        dateFound: '',
        location: '',
        species: '',
        customSpecies: '',
        microchip: '',
        breed: '',
        gender: '',
        petName: '',
        fullName: '',
        phone: '',
        email: ''
    };

    const [form, setForm] = useState(initialFormState);
    const [openSuccess, setOpenSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleClear = () => {
        if (window.confirm("Είστε σίγουροι ότι θέλετε να διαγράψετε όλα τα πεδία;")) {
            setForm(initialFormState);
        }
    };

    const handleSubmit = () => {
        // debugging: f12 -> console in browser
        // console.log("Form Data:", form);

        if (!form.dateFound) {
            alert("Παρακαλώ συμπληρώστε την Ημερομηνία εύρεσης.");
            return;
        }
        if (!form.location) {
            alert("Παρακαλώ συμπληρώστε την Τοποθεσία εύρεσης.");
            return;
        }
        if (!form.species) {
            alert("Παρακαλώ επιλέξτε Είδος κατοικιδίου.");
            return;
        }
        if (form.species === 'Άλλο' && !form.customSpecies) {
            alert("Παρακαλώ προσδιορίστε το είδος του κατοικιδίου.");
            return;
        }
        if (!form.phone && !form.email) {
            alert("Παρακαλώ συμπληρώστε είτε Κινητό είτε Email.");
            return;
        }

        setOpenSuccess(true);
    };

    const handleCloseDialog = () => {
        setOpenSuccess(false);
        navigate('/');
    };

    return (
        <div className='report'>
            <Header />
            <div style={{ paddingTop: '76px', paddingBottom: '20px' }} width='100vw' >
                <Navigation
                    backLabel="Επιστροφή στην Αρχική"
                    backPath="/"
                    crumbs={[{ label: "Αρχική", path: "/" }, { label: "Δήλωση εύρεσης" }]}
                />

                <Box>
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: "35px",
                            fontWeight: 550,
                            marginBottom: "50px",
                            textAlign: "center",
                            lineHeight: 1.3,
                            color: 'black'
                        }}
                    >
                        Δήλωση Εύρεσης Κατοικιδίου
                    </Typography>

                    <Grid container spacing={"35px"} justifyContent="center" marginRight={"45px"} >
                        
                        {/* --- left side --- */}
                        <Grid item sx={{ width: '60%' }} justifyContent="center">
                            <Typography variant="h6" align="center" sx={{ textDecoration: 'underline', mb: 4, fontWeight: 'bold' }}>
                                Στοιχεία κατοικιδίου
                            </Typography>

                            <Grid container spacing={3} justifyContent="center">
                                {/* Column 1: (Date, Location, etc) */}
                                <Grid item sx={{ width: '40%' }} justifyContent="center">
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }} justifyContent="center">
                                        <TextField
                                            required
                                            label="Ημερομηνία εύρεσης"
                                            name="dateFound"
                                            type="date"
                                            value={form.dateFound}
                                            onChange={handleChange}
                                            InputLabelProps={{ shrink: true }}
                                            fullWidth
                                        />
                                        <TextField
                                            required
                                            label="Τοποθεσία εύρεσης"
                                            name="location"
                                            value={form.location}
                                            onChange={handleChange}
                                            placeholder="π.χ. Πάρκο Τρίτση"
                                            fullWidth
                                        />
                                        <TextField
                                        required
                                            select
                                            label="Είδος κατοικιδίου"
                                            name="species"
                                            value={form.species}
                                            onChange={handleChange}
                                            fullWidth
                                        >
                                            {animalTypes.map((option) => (
                                                <MenuItem key={option} value={option}>{option}</MenuItem>
                                            ))}
                                        </TextField>
                                        {form.species === 'Άλλο' && (
                                            <TextField
                                                required
                                                label="Προσδιορίστε το είδος"
                                                name="customSpecies"
                                                value={form.customSpecies}
                                                onChange={handleChange}
                                                placeholder="π.χ. Χάμστερ"
                                                fullWidth
                                                sx={{ mt: -1 }}
                                            />
                                        )}

                                        <TextField
                                            label="Κωδικός μικροτσίπ"
                                            name="microchip"
                                            value={form.microchip}
                                            onChange={handleChange}
                                            fullWidth
                                        />
                                        <TextField
                                            label="Τύπος κατοικιδίου (Ράτσα)"
                                            name="breed"
                                            value={form.breed}
                                            onChange={handleChange}
                                            fullWidth
                                        />
                                    </Box>
                                </Grid>

                                {/* Column 2: (Gender, Name, Photo) */}
                                <Grid item sx={{ width: '40%' }}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                        <TextField
                                            select
                                            label="Φύλο"
                                            name="gender"
                                            value={form.gender}
                                            onChange={handleChange}
                                            fullWidth
                                        >
                                            {genders.map((option) => (
                                                <MenuItem key={option} value={option}>{option}</MenuItem>
                                            ))}
                                        </TextField>

                                        <TextField
                                            label="Όνομα κατοικιδίου"
                                            name="petName"
                                            value={form.petName}
                                            onChange={handleChange}
                                            fullWidth
                                        />

                                        <Paper
                                            variant="outlined"
                                            sx={{
                                                border: '2px dashed #999',
                                                borderRadius: 2,
                                                height: '208px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                bgcolor: '#f9f9f9',
                                                cursor: 'pointer',
                                                '&:hover': { bgcolor: '#f0f0f0' },
                                                mt: 1
                                            }}
                                            component="label"
                                        >
                                            <input type="file" hidden multiple accept="image/*" />
                                            <AddPhotoAlternateIcon sx={{ fontSize: 60, color: '#666', mb: 1 }} />
                                            <Typography color="text.secondary" align="center" sx={{ px: 2 }}>
                                                Drag & drop ή ανέβασμα<br />φωτογραφιών από τη συσκευή μου
                                            </Typography>
                                        </Paper>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Grid>

                        {/* --- right side --- */}
                        <Grid item sx={{ width: '25%' }} >
                            <Typography variant="h6" align="center" sx={{ textDecoration: 'underline', mb: 4, fontWeight: 'bold' }}>
                                Στοιχεία επικοινωνίας
                            </Typography>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                <TextField
                                    required
                                    label="Ονοματεπώνυμο"
                                    name="fullName"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    fullWidth
                                />
                                <Typography
                                    color='#616161ff'>
                                    Συμπληρώστε τουλάχιστον ένα από τα παρακάτω:
                                </Typography>
                                <TextField
                                    required
                                    label="Κινητό"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    fullWidth
                                />
                                <TextField
                                    required
                                    label="Email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    fullWidth
                                />
                            </Box>
                        </Grid>
                    </Grid>

                    {/* buttons */}
                    <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        pt: 6,
                        marginLeft: "70px",
                        marginRight: "70px"
                    }}>
                        <Button
                            variant="contained"
                            color="error"
                            onClick={handleClear}
                            style={{maxWidth: '165px', maxHeight: '43px', minWidth: '165px', minHeight: '43px'}}
                        >
                            Καθαρισμός όλων
                        </Button>

                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={handleSubmit}
                            style={{maxWidth: '255px', maxHeight: '43px', minWidth: '255px', minHeight: '43px'}}
                        >
                            Επιβεβαίωση και καταχώριση
                        </Button>
                    </Box>

                </Box>

                {/* success dialog */}
                <Dialog
                    open={openSuccess}
                    onClose={handleCloseDialog}
                    BackdropProps={{
                        style: {
                            backgroundColor: 'rgba(0, 0, 0, 0.4)',
                            backdropFilter: 'blur(5px)',
                        },
                    }}
                    PaperProps={{
                        sx: {
                            borderRadius: 3,
                            padding: 3,
                            textAlign: 'center',
                            minWidth: '350px',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
                        }
                    }}
                >
                    <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                        <CheckCircleOutlineIcon sx={{ fontSize: 70, color: '#2e7d32' }} />
                        <Typography variant="h5" fontWeight="bold">
                            Επιτυχία!
                        </Typography>
                        <Typography color="text.secondary">
                            Η δήλωση εύρεσης καταχωρήθηκε με επιτυχία.
                            <br />Ευχαριστούμε για τη συμβολή σας!
                        </Typography>
                    </DialogContent>
                    <DialogActions sx={{ justifyContent: 'center', pt: 2 }}>
                        <Button 
                            onClick={handleCloseDialog} 
                            variant="contained" 
                            size="large"
                            sx={{ bgcolor: '#4A6F85', '&:hover': { bgcolor: '#3a586d' } }}
                        >
                            Επιστροφή στην Αρχική
                        </Button>
                    </DialogActions>
                </Dialog>

            </div>
        </div>
    );
}

export default ReportFound;