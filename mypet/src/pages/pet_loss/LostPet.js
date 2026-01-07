import React from 'react';
import Header from '../../components/Header.js';
import Navigation from '../../components/Navigation.js';
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { 
    Box,
    Container,
    Typography,
    Button,
    Paper,
    Breadcrumbs,
    Link
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

function LostPet() {
    const navigate = useNavigate();

    return (
        <Box sx={{ paddingTop: '76px', minHeight: '100vh', backgroundColor: '#fff' }}>
            <Header />

            <Navigation 
                backLabel="Επιστροφή"
                backPath="/"
                crumbs={[
                    { label: "Αρχική", path: "/" },
                    { label: "Απολεσθέντα κατοικίδια", path: "/" },
                    { label: "Απολεσθέν κατοικίδιο" }
                ]}
            />

            {/* Main Content Container */}
            <Container maxWidth="md" sx={{ textAlign: 'center', px: '50px' }}>

                <Typography 
                    variant="h1" 
                    sx={{ 
                        fontSize: '40px', 
                        fontWeight: 600,
                        marginBottom: '35px',
                        color: '#000'
                    }}
                >
                    Χάθηκε ένα κατοικίδιο!
                </Typography>

                {/* Card */}
                <Paper 
                    elevation={0}
                    sx={{
                        backgroundColor: '#fff',
                        padding: '25px 20px',
                        borderRadius: '10px',
                        boxShadow: '0 3px 12px rgba(0,0,0,0.08)',
                        marginBottom: '25px',
                        textAlign: 'left'
                    }}
                >
                    <Typography 
                        sx={{ 
                            fontSize: '19px', 
                            lineHeight: 1.7,
                            color: '#000'
                        }}
                    >
                        <strong>Ο Ρεξ</strong> χάθηκε στην περιοχή <strong>Ζωγράφου, Αθήνα</strong> στις{' '}
                        <strong>11/11/2024</strong>. Είναι <strong>σκύλος</strong> είδους <strong>Τζακ Ράσελ</strong> και ο ιδιοκτήτης
                        σημείωσε: <strong>“Έχει λευκό τρίχωμα με καφέ κηλίδες, όταν χάθηκε φορούσε ένα πράσινο κολάρο χωρίς λουρί.”</strong>
                    </Typography>
                </Paper>

                {/* Question */}
                <Typography 
                    sx={{ 
                        fontSize: '20px', 
                        marginTop: '100px', 
                        marginBottom: '10px',
                        color: '#000'
                    }}
                >
                    Βρήκατε αυτό το κατοικίδιο;
                </Typography>

                {/* Report Button */}
                <Button
                    onClick={() => navigate("/report_found")}
                    sx={{
                        backgroundColor: '#28a745',
                        color: 'white',
                        padding: '12px 28px',
                        borderRadius: '10px',
                        fontSize: '18px',
                        fontWeight: 600,
                        textTransform: 'none',
                        marginBottom: '65px',
                        '&:hover': {
                            backgroundColor: '#23963c',
                        }
                    }}
                >
                    Καταχώρισέ το
                </Button>

            </Container>
        </Box>
    );
}

export default LostPet;