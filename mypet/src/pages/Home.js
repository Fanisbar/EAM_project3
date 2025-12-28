import React from 'react';
import { useNavigate } from "react-router-dom";
import { 
    Box, 
    Typography, 
    Button, 
    InputBase, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow,
    useTheme,
    useMediaQuery
} from '@mui/material';

// Imports εικόνων και components
import vetIcon from '../media/vet_icon.png'; 
import ownerIcon from '../media/owner_icon.png';
import heroImage from '../media/home_hero_image2.png'; // Βεβαιώσου ότι το path είναι σωστό
import GreenTick from '../components/GreenTick.js';
import Header from '../components/Header.js';

function Home() {
    const navigate = useNavigate();
    const theme = useTheme();
    
    // Media queries για να ταιριάζουν με το CSS σου (max-width: 1024px, 900px, 768px, 480px)
    const isTablet = useMediaQuery('(max-width:1024px)');
    const isMobileLarge = useMediaQuery('(max-width:900px)');
    const isMobile = useMediaQuery('(max-width:768px)');
    const isSmallMobile = useMediaQuery('(max-width:480px)');

    // Dummy data
    const dummyPets = [
        { id: 1, name: 'Ρεξ', chip: '111520220900', type: 'Σκύλος', date: '11/11/2024', loc: 'Ζωγράφου, Αθήνα' },
        { id: 2, name: 'Μπιάνκα', chip: '111520220901', type: 'Γάτα', date: '03/06/2024', loc: 'Αγ. Σοφία, Πάτρα' },
        { id: 3, name: 'Μαξ', chip: '111520220902', type: 'Σκύλος', date: '26/03/2025', loc: 'Εξαπλάτανος, Πέλλα' },
        { id: 4, name: 'Μόκα', chip: '111520220903', type: 'Κουνέλι', date: '30/10/2025', loc: 'Δαύλεια, Λιβαδειά' },
    ];

    return (
        <Box sx={{
            minHeight: '100vh',
            width: '100%',
            bgcolor: 'background.paper',
            // Padding logic από το CSS: padding: 120px 90px;
            pt: '120px',
            px: isMobile ? '30px' : (isTablet ? '50px' : '90px'),
            pb: '120px',
            
            // Background image logic
            backgroundImage: `url(${heroImage})`,
            backgroundSize: '100% auto',
            backgroundPosition: 'center 76px',
            backgroundRepeat: 'no-repeat',
            
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            position: 'relative',
            fontFamily: theme.typography.fontFamily,
        }}>
            
            <Header />

            {/*========== Titles ==========*/}
            <Box sx={{ mt: '16px', mb: '16px', maxWidth: '600px' }}>
                <Typography variant="body1" sx={{
                    fontSize: isSmallMobile ? '34px' : (isMobile ? '40px' : (isTablet ? '48px' : '70px')),
                    fontWeight: 750, // ή 800 βάσει του theme
                    color: '#000000',
                    lineHeight: 1.15,
                }}>
                    Τα πάντα για το κατοικίδιό σου
                </Typography>
            </Box>
            
            <Box>
                <Typography variant="body1" sx={{
                    fontSize: isMobile ? '18px' : '30px',
                    fontWeight: 400,
                    color: '#333333',
                }}>
                    Online, γρήγορα, εύκολα!
                </Typography>
            </Box>

            {/*================ Found Pet Section ================*/}
            <Box sx={{
                bgcolor: '#8d8d8d', // Γκρι από το CSS
                color: '#ffffff',
                width: '350px',
                p: '24px 20px',
                mt: '40px',
                border: '2px solid #000000',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
            }}>
                <Typography sx={{ fontSize: '20px', fontWeight: 600, textAlign: 'center' }}>
                    Βρήκες χαμένο κατοικίδιο;
                </Typography>
                
                {/* Κουμπί Αναζήτηση Κτηνιάτρου */}
                <Button 
                    onClick={() => navigate("vet_search")}
                    sx={{
                        bgcolor: theme.palette.secondary.main,
                        color: '#ffffff',
                        borderRadius: '15px',
                        padding: '12px 24px',
                        fontSize: '18px',
                        fontWeight: 600,
                        textTransform: 'none',
                        width: 'auto',
                        '&:hover': {
                            bgcolor: '#34a443',
                        }
                    }}
                >
                    Αναζήτησε κτηνίατρο
                </Button>

                {/* Κουμπί Ενημέρωση Ιδιοκτήτη */}
                <Button 
                    onClick={() => navigate("/found_pet")}
                    sx={{
                        bgcolor: theme.palette.secondary.main,
                        color: '#ffffff',
                        borderRadius: '15px',
                        padding: '12px 24px',
                        fontSize: '18px',
                        fontWeight: 600,
                        textTransform: 'none',
                        width: 'auto',
                        '&:hover': {
                            bgcolor: '#34a443',
                        }
                    }}
                >
                    Ενημέρωση ιδιοκτήτη
                </Button>
            </Box>

            {/*================ Quick Info Sections ================*/}
            <Box sx={{
                display: 'flex',
                flexDirection: isMobileLarge ? 'column' : 'row',
                justifyContent: 'center',
                alignItems: isMobileLarge ? 'center' : 'flex-start',
                gap: isMobileLarge ? '40px' : '200px',
                width: '100%',
                mt: '100px',
                flexWrap: 'wrap',
            }}>
                
                {/* --- Left Column: Vet --- */}
                <InfoColumn 
                    icon={vetIcon} 
                    title="Κτηνίατρος" 
                    navigate={navigate}
                    items={[
                        { text: 'Καταχώριση νέου κατοικιδίου', path: '/vet/register' },
                        { text: 'Διαχείριση ραντεβού', path: '/vet/appointments' },
                        { text: 'Καταγραφή ιατρικών πράξεων', path: '/vet/records' }
                    ]}
                />

                {/* --- Right Column: Owner --- */}
                <InfoColumn 
                    icon={ownerIcon} 
                    title="Ιδιοκτήτης" 
                    navigate={navigate}
                    items={[
                        { text: 'Πρόσβαση στο βιβλιάριο υγείας', path: '/owner/health-book' },
                        { text: 'Δήλωση απώλειας/εύρεσης', path: '/owner/lost-found' },
                        { text: 'Αναζήτηση & αξιολόγηση κτηνιάτρου', path: '/owner/search-vet' }
                    ]}
                />

            </Box>
            
            <Box sx={{ mt: '60px', textAlign: 'center', width: '100%' }}>
                <Typography sx={{ fontSize: '18px', color: '#333', fontWeight: 500 }}>
                    ...και άλλες διαθέσιμες υπηρεσίες για τη διαχείριση και την φροντίδα κατοικιδίων
                </Typography>
            </Box>

            {/*================ Lost Pets Section ================*/}
            <Box sx={{ width: '100%', mt: '100px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography 
                    onClick={() => navigate('/all_lost_pets')}
                    sx={{
                        fontSize: isMobile ? '26px' : '32px',
                        fontWeight: 600,
                        color: '#000',
                        mb: '20px',
                        pl: '10px',
                        cursor: 'pointer'
                    }}
                >
                    Απολεσθέντα κατοικίδια
                </Typography>

                {/* Blue Container */}
                <Box sx={{
                    bgcolor: theme.palette.primary.main,
                    width: '100%',
                    borderRadius: '12px',
                    p: isMobile ? '15px' : '30px',
                    color: '#ffffff',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                }}>
                    
                    {/* Search Bar */}
                    <Box sx={{ position: 'relative', mb: '25px', width: '100%' }}>
                        <InputBase
                            placeholder="Αναζήτηση... (όνομα ή κωδικός μικροτσίπ)"
                            sx={{
                                width: '100%',
                                padding: '12px 16px',
                                paddingRight: '45px',
                                bgcolor: 'transparent',
                                border: '1px solid #ffffff',
                                borderRadius: '6px',
                                color: 'white',
                                fontSize: '16px',
                                fontStyle: 'italic',
                                '& input::placeholder': {
                                    color: '#cccccc',
                                    fontStyle: 'italic',
                                    opacity: 1,
                                }
                            }}
                        />
                        <Box sx={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', display: 'flex' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </Box>
                    </Box>

                    {/* Table */}
                    <TableContainer sx={{ width: '100%', overflowX: 'auto' }}>
                        <Table sx={{ borderCollapse: 'collapse', color: 'white' }}>
                            <TableHead>
                                <TableRow>
                                    {['Όνομα', 'Κωδικός μικροτσίπ', 'Τύπος', 'Ημερομηνία εξαφάνισης', 'Τοποθεσία', ''].map((head, index) => (
                                        <TableCell key={index} sx={{
                                            border: '1px solid #ffffff',
                                            padding: isMobile ? '8px' : '12px',
                                            textAlign: 'center',
                                            fontSize: isMobile ? '14px' : '16px',
                                            fontWeight: 700,
                                            color: 'white',
                                            bgcolor: theme.palette.primary.main
                                        }}>
                                            {head}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {dummyPets.map((pet) => (
                                    <TableRow key={pet.id}>
                                        <TableCell sx={tableCellStyle(isMobile)}>{pet.name}</TableCell>
                                        <TableCell sx={tableCellStyle(isMobile)}>{pet.chip}</TableCell>
                                        <TableCell sx={tableCellStyle(isMobile)}>{pet.type}</TableCell>
                                        <TableCell sx={tableCellStyle(isMobile)}>{pet.date}</TableCell>
                                        <TableCell sx={tableCellStyle(isMobile)}>{pet.loc}</TableCell>
                                        <TableCell sx={{ ...tableCellStyle(isMobile), borderRight: '1px solid white' }}>
                                            <Button 
                                                onClick={() => navigate('/lost_pet')}
                                                sx={{
                                                    background: 'none',
                                                    border: 'none',
                                                    color: '#ffffff',
                                                    fontWeight: 700,
                                                    textDecoration: 'underline',
                                                    textTransform: 'none',
                                                    fontSize: '15px',
                                                    minWidth: 'auto',
                                                    padding: 0,
                                                    '&:hover': {
                                                        color: '#cccccc',
                                                        backgroundColor: 'transparent',
                                                        textDecoration: 'underline',
                                                    }
                                                }}
                                            >
                                                Λεπτομέρειες
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
                
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', mt: '20px' }}>
                    <Button 
                        onClick={() => navigate('/all_lost_pets')}
                        sx={{
                            bgcolor: theme.palette.primary.main,
                            borderRadius: '6px',
                            color: '#ffffff',
                            fontSize: '16px',
                            fontWeight: 600,
                            padding: '10px 20px',
                            textTransform: 'none',
                            '&:hover': {
                                bgcolor: theme.palette.primary.main,
                                opacity: 0.8,
                                textDecoration: 'underline',
                            }
                        }}
                    >
                        Δείτε περισσότερα...
                    </Button>
                </Box>
            </Box>

        </Box>
    );
}

// Helper component για τις στήλες (Κτηνίατρος / Ιδιοκτήτης) για να μην επαναλαμβάνουμε κώδικα
const InfoColumn = ({ icon, title, items, navigate }) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '400px', width: '100%' }}>
            <Box component="img" src={icon} alt={title} sx={{ height: '100px', width: 'auto', mb: 0 }} />
            <Typography variant="h3" sx={{ fontSize: '24px', fontWeight: 730, mb: '20px', color: '#000000' }}>
                {title}
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
                {items.map((item, index) => (
                    <Box 
                        key={index} 
                        onClick={() => navigate(item.path)}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            cursor: 'pointer',
                            transition: 'transform 0.2s ease',
                            padding: '5px',
                            borderRadius: '8px',
                            justifyContent: { xs: 'center', md: 'flex-start' },
                            '&:hover': {
                                bgcolor: 'rgba(59, 181, 74, 0.1)',
                                transform: 'translateX(5px)',
                            }
                        }}
                    >
                        <Box sx={{ minWidth: '24px', pt: '6px' }}><GreenTick /></Box>
                        <Typography sx={{ fontSize: '18px', fontWeight: 500, color: '#000000', textAlign: 'left' }}>
                            {item.text}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

// Helper style για τα κελιά του πίνακα
const tableCellStyle = (isMobile) => ({
    border: '1px solid #ffffff',
    padding: isMobile ? '8px' : '12px',
    textAlign: 'center',
    fontSize: isMobile ? '14px' : '16px',
    color: 'white',
});

export default Home;