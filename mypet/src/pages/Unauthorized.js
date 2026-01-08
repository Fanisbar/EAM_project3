import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PreLoginHeader from '../components/PreLoginHeader.js';

const Unauthorized = () => {
    const navigate = useNavigate();

    return (
        <Container maxWidth="sm" sx={{ pt: "76px", mb: "240px", textAlign: 'center' }}>
            <PreLoginHeader/>
            <Typography variant="h1" sx={{ pt: "20px", fontSize: '4rem', fontWeight: 'bold', color: '#d32f2f' }}>
                403
            </Typography>
            <Typography variant="h5" sx={{ mt: 2, mb: 4 }}>
                Δεν έχετε δικαίωμα πρόσβασης σε αυτή τη σελίδα.
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
                <Button variant="outlined" onClick={() => navigate(-1)}>
                    Πίσω
                </Button>
                <Button variant="contained" color="primary" onClick={() => navigate('/')}>
                    Επιστροφή στην Αρχική
                </Button>
            </Box>
        </Container>
    );
};

export default Unauthorized;