import React from "react";
import {
    Container,
    Grid,
    Box,
    Typography,
    TextField,
    Button,
    MenuItem,
    Link,
    Breadcrumbs
} from "@mui/material";
// Προσθήκη imports για να δουλέψει όπως το LostPet.js
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";	

function Contact() {
    const navigate = useNavigate(); // Χρειαζόμαστε το hook για την πλοήγηση

    return (
        <Box component="main" sx={{ pb: 4, pt: '76px', backgroundColor: '#fff', minHeight: '100vh' }}>
            <Header />

            <Navigation 
				backLabel="Επιστροφή"
				backPath="/"
				crumbs={[
					{ label: "Αρχική", path: "/" },
					{ label: "Επικοινωνία" } // Χωρίς path = Τρέχουσα σελίδα
				]}
			/>

            <Container maxWidth="lg" sx={{ py: 0, px: { xs: 2.5, md: 3 } }}>

                {/* Τίτλος - Προσαρμογή στο στυλ του LostPet (Κεντραρισμένος, H1) */}
                <Typography
                    variant="h1" 
                    sx={{
                        fontSize: '35px', // Μέγεθος όπως στο LostPet
                        fontWeight: 550,
                        marginBottom: '40px',
                        textAlign: 'center',
                        lineHeight: 1.3
                    }}
                >
                    Επικοινωνήστε κατευθείαν με την ομάδα του myPet<br/>συμπληρώνοντας την παρακάτω φόρμα.
                </Typography>

                <Grid container spacing={5}>
                
                    {/* === ΑΡΙΣΤΕΡΑ: ΦΟΡΜΑ === */}
                    <Grid item xs={12} md={6.5}>
                        <Box component="form" noValidate autoComplete="off">
                        
                            {/* Dropdown */}
                            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 1, color: "#000" }}>
                                Θέμα επικοινωνίας (*)
                            </Typography>
                            <TextField
                                select
                                fullWidth
                                defaultValue=""
                                size="small"
                                required
                                sx={{ mb: 3 }}
                                SelectProps={{ displayEmpty: true }}
                            >
                                <MenuItem value="">Επιλέξτε</MenuItem>
                                <MenuItem value="general">Γενική Ερώτηση</MenuItem>
                                <MenuItem value="technical">Τεχνικό Πρόβλημα</MenuItem>
                                <MenuItem value="collab">Συνεργασία</MenuItem>
                            </TextField>

                            {/* Textarea */}
                            <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 1, color: "#000" }}>
                                Πώς μπορούμε να εξυπηρετήσουμε; (*)
                            </Typography>
                            <TextField
                                multiline
                                rows={4}
                                fullWidth
                                placeholder="Πληκτρολογήστε το μήνυμά σας"
                                required
                                sx={{ mb: 3 }}
                            />

                            <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, mt: 4, mb: 2, color: "#000" }}>
                                Προσωπικά στοιχεία
                            </Typography>

                            {/* Όνομα / Επίθετο */}
                            <Grid container spacing={2} sx={{ mb: 2 }}>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 1, color: "#000" }}>
                                        Όνομα
                                    </Typography>
                                    <TextField fullWidth placeholder="Μαρία" size="small" />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 1, color: "#000" }}>
                                        Επίθετο
                                    </Typography>
                                    <TextField fullWidth placeholder="Γεωργίου" size="small" />
                                </Grid>
                            </Grid>

                            {/* Τηλέφωνο / Email */}
                            <Grid container spacing={2} sx={{ mb: 2 }}>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 1, color: "#000" }}>
                                        Τηλέφωνο
                                    </Typography>
                                    <TextField fullWidth placeholder="+30 6900000000" type="tel" size="small" />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 500, mb: 1, color: "#000" }}>
                                        Email
                                    </Typography>
                                    <TextField fullWidth placeholder="mary@mail.com" type="email" size="small" />
                                </Grid>
                            </Grid>

                            {/* Κουμπί Υποβολής */}
                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                sx={{
                                    mt: 2,
                                    mb: 8,
                                    py: 1.5,
                                    bgcolor: "#1677ff", 
                                    fontWeight: 600,
                                    textTransform: "none",
                                    fontSize: "1rem",
                                    "&:hover": { bgcolor: "#0f5ed7" },
                                }}
                            >
                                Υποβολή
                            </Button>
                        </Box>
                    </Grid>

                    {/* === ΔΕΞΙΑ: ΧΑΡΤΗΣ + INFO === */}
                    <Grid item xs={12} md={5.5}>
                        
                        {/* Χάρτης */}
                        <Box
                            sx={{
                                width: "100%",
                                height: "260px",
                                borderRadius: "8px",
                                overflow: "hidden",
                                mb: 2,
                                bgcolor: "#eee",
                            }}
                        >
                            <iframe
                                title="map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3144.8590886241697!2d23.7314589765625!3d37.97448397193576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1bd3bd20e28d1%3A0x6d5351745244585!2sEvaggelistrias%202%2C%20Athina%20105%2063!5e0!3m2!1sen!2sgr!4v1703698000000!5m2!1sen!2sgr"
                                loading="lazy"
                                style={{ width: "100%", height: "100%", border: "none" }}
                            />
                        </Box>

                        {/* Info Box */}
                        <Box
                            sx={{
                                bgcolor: "#9dbbff",
                                p: 3,
                                borderRadius: 2,
                                display: "grid",
                                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                                gap: 2,
                                fontSize: "0.9rem",
                                color: "#000"
                            }}
                        >
                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
                                    Διεύθυνση
                                </Typography>
                                <Typography variant="body2">Ευαγγελιστρίας 2, 10183, Αθήνα</Typography>
                            </Box>

                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
                                    Email
                                </Typography>
                                <Typography variant="body2">info@mypet.gr</Typography>
                            </Box>

                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
                                    Τηλέφωνο
                                </Typography>
                                <Typography variant="body2">+30 213 164 0000</Typography>
                            </Box>

                            <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
                                    Εξυπηρέτηση πελατών
                                </Typography>
                                <Typography variant="body2">Δευτέρα έως Παρασκευή 09:30 - 18:00</Typography>
                            </Box>
                        </Box>
                    </Grid>

                </Grid>
            </Container>
        </Box>
    );
}

export default Contact;