import React from 'react';
import { Box, Button, Breadcrumbs, Link, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

function Navigation({ backLabel, backPath, crumbs }) {
    const navigate = useNavigate();

    return (
        <Box 
            sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 3,
                mt: 3,
                mb: 4
            }}
        >
            {/* Κουμπί Επιστροφής */}
            <Button 
                startIcon={<ArrowBackIcon sx={{ fontSize: 18 }} />}
                onClick={() => navigate(backPath)}
                sx={{
                    backgroundColor: '#d5d5d5ff',
                    color: '#000',
                    textTransform: 'none',
                    borderRadius: 2,
                    padding: '10px 14px',
                    fontSize: '15px',
                    border: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                        backgroundColor: '#e8e8e8',
                        boxShadow: 'none',
                    }
                }}
            >
                {backLabel}
            </Button>

            {/* Breadcrumbs */}
            <Breadcrumbs 
                separator=">" 
                aria-label="breadcrumb" 
                sx={{ fontSize: '14px', color: '#666' }}
            >
                {crumbs.map((crumb, index) => (
                    crumb.path ? (
                        // Αν υπάρχει path, είναι Link (προηγούμενο βήμα)
                        <Link 
                            key={index}
                            component={RouterLink} 
                            underline="hover" 
                            color="inherit" 
                            to={crumb.path}
                        >
                            {crumb.label}
                        </Link>
                    ) : (
                        // Αν ΔΕΝ υπάρχει path, είναι Typography (τρέχουσα σελίδα)
                        <Typography 
                            key={index}
                            color="text.primary" 
                            sx={{ fontSize: '14px' }}
                        >
                            {crumb.label}
                        </Typography>
                    )
                ))}
            </Breadcrumbs>
        </Box>
    );
}

export default Navigation;