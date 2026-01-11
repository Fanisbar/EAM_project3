import React, { useState } from 'react';
import Header from '../../components/Header.js';
import Navigation from '../../components/Navigation.js';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Menu, 
  MenuItem,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Card,
  CardMedia,
  CardContent,
  Paper,
  Stack,
  Chip,
  Grid
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import theme from '../../theme.js';

const rows = [
    { image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=150&q=80', name: 'Ρεξ', microchip: '111520220900', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Golden Retriever', color: 'Ξανθό', date: '11/11/2024', location: 'Ζωγράφου, Αθήνα' },
    { image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=150&q=80', name: 'Μπιάνκα', microchip: '111520220901', type: 'Γάτα', gender: 'Θηλυκό', breed: 'Ευρωπαϊκή', color: 'Άσπρο', date: '03/06/2024', location: 'Αγ. Σοφία, Πάτρα' },
    { image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=150&q=80', name: 'Μαξ', microchip: '111520220902', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Labrador', color: 'Μαύρο', date: '26/03/2025', location: 'Εξαπλάτανος, Πέλλα' },
    { image: 'https://images.unsplash.com/photo-1726343461237-c4141489ffb4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Μόκα', microchip: '111520220903', type: 'Κουνέλι', gender: 'Θηλυκό', breed: 'Νάνος', color: 'Καφέ', date: '30/10/2025', location: 'Δαύλεια, Λιβαδειά' },
    { image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=150&q=80', name: 'Λούνα', microchip: '111520220904', type: 'Γάτα', gender: 'Θηλυκό', breed: 'Σιάμ', color: 'Γκρι', date: '14/02/2021', location: 'Κέντρο, Θεσσαλονίκη' },
    { image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=150&q=80', name: 'Άρης', microchip: '111520220905', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Μπόξερ', color: 'Καφέ', date: '12/01/2024', location: 'Ηράκλειο, Κρήτη' },
    { image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=150&q=80', name: 'Λίλα', microchip: '111520220906', type: 'Χελώνα', gender: 'Θηλυκό', breed: 'Ξηράς', color: 'Πράσινο', date: '22/01/2023', location: 'Καρδίτσα' },
    { image: 'https://images.unsplash.com/photo-1550172268-9a48af98ac5f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Μάρκος', microchip: '111520220907', type: 'Φίδι', gender: 'Αρσενικό', breed: 'Πύθωνας', color: 'Κίτρινο', date: '29/08/2022', location: 'Καλαμαριά, Θεσσαλονίκη' },
    { image: 'https://www.neolaia.gr/wp-content/uploads/2015/03/111.png', name: 'Μήτσος', microchip: '111520220908', type: 'Ιγκουάνα', gender: 'Αρσενικό', breed: 'Πράσινο', color: 'Πράσινο', date: '14/10/2023', location: 'Κηφισιά, Αθήνα' },
    { image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgcfZFHWpBOtQcKWJEsXIRwKT6HCTjv2pobCb057U3HwpNWy09x_ire2y9WyeF-ce4eGDSnHK2I3fFFh1hXUmIz-d1fwFo1RCHM8ANa_o_ZTrmigI-3KjHdlA3KB8c0Ne9xebTAsQWuL64/s1600/113.jpg', name: 'Ντόλυ', microchip: '111520220909', type: 'Άλογο', gender: 'Θηλυκό', breed: 'Αραβικό', color: 'Καφέ', date: '26/02/2020', location: 'Άγρια Δύση' },
    { image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=150&q=80', name: 'Μπρούνο', microchip: '111520220910', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Pug', color: 'Μπεζ', date: '19/09/2024', location: 'Αρεόπολη, Λακωνία' },
    { image: 'https://image.petmd.com/files/styles/863x625/public/2023-09/ferret%20on%20leash.jpg', name: 'Ρία', microchip: '111520220911', type: 'Κουνάβι', gender: 'Θηλυκό', breed: '-', color: 'Γκρι', date: '11/03/2020', location: 'Ιλίσια, Αθήνα' },
    { image: 'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=150&q=80', name: 'Φοίβος', microchip: '111520220912', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Husky', color: 'Ασπρόμαυρο', date: '05/01/2025', location: 'Περιστέρι, Αθήνα' },
    { image: 'https://images.unsplash.com/photo-1591429939960-b7d5add10b5c?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Μιλού', microchip: '111520220913', type: 'Γάτα', gender: 'Θηλυκό', breed: 'Περσίας', color: 'Άσπρο', date: '18/12/2024', location: 'Βόλος, Μαγνησία' },
    { image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=150&q=80', name: 'Ρόκυ', microchip: '111520220914', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Pitbull', color: 'Καφέ', date: '22/11/2025', location: 'Γλυφάδα, Αθήνα' },
    { image: 'https://images.unsplash.com/photo-1645760314578-9a2db877a8b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBhcnJvdCUyMG1hY2F3fGVufDB8fDB8fHwy', name: 'Πέπε', microchip: '111520220915', type: 'Παπαγάλος', gender: 'Άγνωστο', breed: 'Macaw', color: 'Πολύχρωμο', date: '10/09/2024', location: 'Νέα Σμύρνη, Αθήνα' },
    { image: 'https://images.unsplash.com/photo-1664138304624-bc468f60d1c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3JhbmdlJTIwZ2luZ2VyJTIwY2F0fGVufDB8fDB8fHwy', name: 'Σίμπα', microchip: '111520220916', type: 'Γάτα', gender: 'Αρσενικό', breed: 'Ginger', color: 'Πορτοκαλί', date: '14/03/2023', location: 'Χανιά, Κρήτη' },
    { image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=150&q=80', name: 'Ήρα', microchip: '111520220917', type: 'Σκύλος', gender: 'Θηλυκό', breed: 'Doberman', color: 'Μαύρο', date: '02/07/2024', location: 'Λάρισα' },
    { image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=150&q=80', name: 'Θανάσης', microchip: '111520220918', type: 'Χάμστερ', gender: 'Αρσενικό', breed: '-', color: 'Καφέ', date: '28/05/2025', location: 'Ξάνθη' },
    { image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=150&q=80', name: 'Κανέλα', microchip: '111520220919', type: 'Γάτα', gender: 'Θηλυκό', breed: 'Tabby', color: 'Καφέ', date: '09/02/2022', location: 'Ναύπλιο' },
    { image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=150&q=80', name: 'Δίας', microchip: '111520220920', type: 'Σκύλος', gender: 'Αρσενικό', breed: 'Rottweiler', color: 'Μαύρο', date: '17/08/2024', location: 'Καλαμάτα, Μεσσηνία' },
    { image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=150&q=80', name: 'Τίγρης', microchip: '111520220921', type: 'Γάτα', gender: 'Αρσενικό', breed: 'Bengal', color: 'Παρδαλό', date: '30/01/2025', location: 'Ιωάννινα' },
    { image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=150&q=80', name: 'Μπουμπού', microchip: '111520220922', type: 'Σκύλος', gender: 'Θηλυκό', breed: 'Terrier', color: 'Άσπρο', date: '12/04/2023', location: 'Χαλάνδρι, Αθήνα' },
    { image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=150&q=80', name: 'Ζιζή', microchip: '111520220923', type: 'Σκαντζόχοιρος', gender: 'Θηλυκό', breed: '-', color: 'Καφέ', date: '19/10/2024', location: 'Πήλιο' },
];

function AllLostPets() {
    const navigate = useNavigate();

    // state for dropdowns
    const [filterAnchorEl, setFilterAnchorEl] = useState(null);
    const [sortAnchorEl, setSortAnchorEl] = useState(null);

    const [searchQuery, setSearchQuery] = useState("");

    const [tableData, setTableData] = useState(rows);

    const [filterDialog, setFilterDialog] = useState({ open: false, type: '' });
    const [tempType, setTempType] = useState('');
    const [dateRange, setDateRange] = useState({ from: '', to: '' });
    const [tempLocation, setTempLocation] = useState('');

    const uniqueTypes = [...new Set(rows.map(item => item.type))];

    // date parsers/converters
    const parseRowDate = (dateStr) => {
        const [day, month, year] = dateStr.split('/');
        return new Date(`${year}-${month}-${day}`).getTime();
    };
    
    const parseInputDate = (dateStr) => {
        return new Date(dateStr).getTime();
    };

    const handleOpenTypeFilter = () => {
        handleFilterClose();
        setFilterDialog({ open: true, type: 'type_select' });
    };

    const handleOpenDateFilter = () => {
        handleFilterClose();
        setFilterDialog({ open: true, type: 'date_range' });
    };

    const handleLocationFilter = () => {
        handleFilterClose();
        setTempLocation('');
        setFilterDialog({ open: true, type: 'location_input' });
    };

    const activeFilters = {};
    if (tempType) activeFilters['type'] = tempType;
    if (tempLocation) activeFilters['location'] = tempLocation;
    if (dateRange.from || dateRange.to) activeFilters['date'] = `${dateRange.from || '...'} - ${dateRange.to || '...'}`;

    // Μετάφραση κλειδιών σε Ελληνικά
    const getKeyLabel = (key) => {
        const labels = { type: 'Τύπος', location: 'Τοποθεσία', date: 'Ημερομηνία' };
        return labels[key] || key;
    };

    const handleResetFilters = () => {
        handleFilterClose();
        setTableData(rows);
        setSearchQuery("");
        // reset variables
        setTempType('');
        setTempLocation('');
        setDateRange({ from: '', to: '' });
    };

    // function for "clear all"
    const clearAllFilters = () => {
        handleResetFilters();
    };

    const clearFilter = (key) => {
        let newType = tempType;
        let newLocation = tempLocation;
        let newDate = dateRange;

        if (key === 'type') { setTempType(''); newType = ''; }
        if (key === 'location') { setTempLocation(''); newLocation = ''; }
        if (key === 'date') { setDateRange({ from: '', to: '' }); newDate = { from: '', to: '' }; }

        let filtered = rows;

        if (newType) {
            filtered = filtered.filter(row => row.type === newType);
        }
        if (newLocation) {
            filtered = filtered.filter(row => row.location.toLowerCase().includes(newLocation.toLowerCase()));
        }
        if (newDate.from || newDate.to) {
             const fromTime = newDate.from ? parseInputDate(newDate.from) : -Infinity;
             const toTime = newDate.to ? parseInputDate(newDate.to) : Infinity;
             filtered = filtered.filter(row => {
                const rowTime = parseRowDate(row.date);
                return rowTime >= fromTime && rowTime <= toTime;
            });
        }
        
        setTableData(filtered);
    };

    // filter apply
    const applyAdvancedFilter = () => {
        let filtered = rows;

        if (filterDialog.type === 'type_select' && tempType) {
            filtered = rows.filter(row => row.type === tempType);
        } 
        else if (filterDialog.type === 'date_range') {
            const fromTime = dateRange.from ? parseInputDate(dateRange.from) : -Infinity;
            const toTime = dateRange.to ? parseInputDate(dateRange.to) : Infinity;

            filtered = rows.filter(row => {
                const rowTime = parseRowDate(row.date);
                return rowTime >= fromTime && rowTime <= toTime;
            });
        }
        else if (filterDialog.type === 'location_input' && tempLocation) {
            filtered = rows.filter(row => 
                row.location.toLowerCase().includes(tempLocation.toLowerCase())
            );
        }
        setTableData(filtered);
        setFilterDialog({ open: false, type: '' });
    };

    const openFilter = Boolean(filterAnchorEl);
    const openSort = Boolean(sortAnchorEl);

    const handleFilterClose = () => {
        setFilterAnchorEl(null);
    };

    const handleSortClose = () => {
        setSortAnchorEl(null);
    };

    const handleSortOption = (option) => {
        const sortedData = [...tableData].sort((a, b) => {
            switch (option) {
                case 'nameAsc':
                    return a.name.localeCompare(b.name);
                case 'nameDesc':
                    return b.name.localeCompare(a.name);
                case 'dateNewest':
                    return parseRowDate(b.date) - parseRowDate(a.date);
                case 'dateOldest':
                    return parseRowDate(a.date) - parseRowDate(b.date);
                case 'microchipAsc':
                    return a.microchip.localeCompare(b.microchip);
                case 'microchipDesc':
                    return b.microchip.localeCompare(a.microchip);
                default:
                    return 0;
            }
        });
        setTableData(sortedData); // table update
        handleSortClose();        // menu close
    };

    const handleSearch = (event) => {
        const query = event.target.value.toLowerCase();
        setSearchQuery(query);

        const filtered = rows.filter((row) => 
            row.name.toLowerCase().includes(query) || 
            row.microchip.includes(query)
        );

        setTableData(filtered);
    };

    return (
        <div className='all_lost_pets'>
            <Header />
            <div style={{ paddingTop: '76px' }}>
                <Navigation
                    backLabel="Επιστροφή στην Αρχική"
                    backPath="/"
                    crumbs={[{ label: "Αρχική", path: "/" }, { label: "Χαμένα κατοικίδια" }]}
                />
                <Container maxWidth={false} sx={{ maxWidth: '90%', mx: 'auto', mb: 8 }}>
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: "35px",
                            fontWeight: 550,
                            marginBottom: "40px",
                            textAlign: "center",
                            lineHeight: 1.3,
                            color: 'black'
                        }}
                    >
                        Χαμένα κατοικίδια
                    </Typography>
                    
                    <Paper 
                        elevation={3} 
                        sx={{ 
                            p: 3, 
                            mb: 4, 
                            borderRadius: 3, 
                            bgcolor: 'white',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2
                        }}
                    >
                        <Stack
                            direction={{ xs: 'column', md: 'row' }}
                            spacing={2} 
                            alignItems="center"
                            width="100%"
                        >
                            <Box sx={{ flexGrow: 1, width: { xs: '100%', md: 'auto' } }}>
                                <TextField
                                    fullWidth
                                    placeholder="Αναζήτηση... (όνομα ή κωδικό μικροτσίπ)"
                                    variant="outlined"
                                    size="small"
                                    value={searchQuery}
                                    onChange={handleSearch}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchIcon color="action" />
                                            </InputAdornment>
                                        ),
                                    }}
                                    sx={{ bgcolor: '#f9f9f9', borderRadius: 1 }}
                                />
                            </Box>
                            <Box sx={{ 
                                display: 'flex',
                                gap: 2,
                                width: { xs: '100%', md: 'auto' },
                                justifyContent: { xs: 'flex-start', md: 'flex-end' },
                                flexShrink: 0
                            }}>
                                <Button
                                    startIcon={<FilterListIcon />}
                                    variant="outlined"
                                    onClick={(e) => setFilterAnchorEl(e.currentTarget)}
                                    sx={{ height: 42, borderColor: '#ddd', color: 'white', bgcolor: theme.palette.other_buttons.main }}
                                >
                                    Φίλτρα
                                </Button>
                                
                                <Button
                                    startIcon={<SwapVertIcon />}
                                    variant="outlined"
                                    onClick={(e) => setSortAnchorEl(e.currentTarget)}
                                    sx={{ height: 42, borderColor: '#ddd', color: 'white', bgcolor: theme.palette.other_buttons.main }}
                                >
                                    Ταξινόμηση
                                </Button>
                            </Box>
                        </Stack>
                        {Object.keys(activeFilters).length > 0 && (
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                                {Object.entries(activeFilters).map(([key, value]) => (
                                    <Chip
                                        key={key}
                                        label={`${getKeyLabel(key)}: ${value}`}
                                        onDelete={() => clearFilter(key)}
                                        color="primary"
                                        variant="outlined"
                                    />
                                ))}
                                <Button size="small" onClick={clearAllFilters} sx={{ color: 'text.secondary' }}>
                                    Καθαρισμός όλων
                                </Button>
                            </Box>
                        )}

                        <Menu
                            anchorEl={filterAnchorEl}
                            open={openFilter}
                            onClose={handleFilterClose}
                            MenuListProps={{ 'aria-labelledby': 'filter-button' }}
                            PaperProps={{
                                sx: { bgcolor: '#4A6F85', color: 'white' }
                            }}
                        >
                            <MenuItem onClick={handleOpenTypeFilter}>Τύπος</MenuItem>
                            <MenuItem onClick={handleOpenDateFilter}>Ημερομηνία εξαφάνισης</MenuItem>
                            <MenuItem onClick={handleLocationFilter}>Τοποθεσία εξαφάνισης</MenuItem>
                        </Menu>

                        <Menu
                            anchorEl={sortAnchorEl}
                            open={openSort}
                            onClose={handleSortClose}
                            MenuListProps={{ 'aria-labelledby': 'sort-button' }}
                            PaperProps={{
                                sx: {
                                    bgcolor: '#4A6F85',
                                    color: 'white',
                                }
                            }}
                        >
                            <MenuItem onClick={() => handleSortOption('nameAsc')}>Όνομα (αύξουσα)</MenuItem>
                            <MenuItem onClick={() => handleSortOption('nameDesc')}>Όνομα (φθίνουσα)</MenuItem>
                            <Divider sx={{ my: 0.5 }} />
                            <MenuItem onClick={() => handleSortOption('dateNewest')}>Ημερομηνία εξαφάνισης (νεότερα)</MenuItem>
                            <MenuItem onClick={() => handleSortOption('dateOldest')}>Ημερομηνία εξαφάνισης (παλαιότερα)</MenuItem>
                            <Divider sx={{ my: 0.5 }} />
                            <MenuItem onClick={() => handleSortOption('microchipAsc')}>Κωδικός μικροτσίπ (αύξουσα)</MenuItem>
                            <MenuItem onClick={() => handleSortOption('microchipDesc')}>Κωδικός μικροτσίπ (φθίνουσα)</MenuItem>
                        </Menu>
                    </Paper>


                    {/* --- ΛΙΣΤΑ ΑΠΟΤΕΛΕΣΜΑΤΩΝ ΜΕ ΚΑΡΤΕΣ --- */}
                    <Stack spacing={3}>
                        {tableData.map((row, index) => (
                            <Card 
                                key={index} 
                                sx={{ 
                                    display: 'flex', 
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    bgcolor: theme.palette.primary.main,
                                    borderRadius: 3,
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                    transition: 'transform 0.2s',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
                                    }
                                }}
                            >
                                {/* photo */}
                                <CardMedia
                                    component="img"
                                    sx={{ 
                                        width: { xs: '100%', sm: 200 },
                                        height: { xs: '100%', sm: 200 },
                                        objectFit: 'cover'
                                    }}
                                    image={row.image}
                                    alt={row.name}
                                />

                                {/* details */}
                                <CardContent sx={{ flex: 1, p: 3 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                        <Box>
                                            <Typography variant="h2" component="div" fontWeight="bold" color='white' >
                                                {row.name}
                                            </Typography>
                                            <Typography variant="body2" color='#d3d3d3ff' sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                                                {row.location}
                                            </Typography>
                                        </Box>
                                        <Chip label={row.type} size="small" sx={{ bgcolor: '#aadafcff', color: theme.palette.primary.main, fontWeight: 'bold' }} />
                                    </Box>

                                    <Grid container spacing={4}>
                                        <Grid item xs={6} sm={4}>
                                            <Typography variant="caption" color='#d3d3d3ff'>Ράτσα</Typography>
                                            <Typography fontSize="25px" color='white' fontWeight={500}>{row.breed}</Typography>
                                        </Grid>
                                        <Grid item xs={6} sm={4}>
                                            <Typography variant="caption" color='#d3d3d3ff'>Χρώμα</Typography>
                                            <Typography fontSize="25px" color='white' fontWeight={500}>{row.color}</Typography>
                                        </Grid>
                                        <Grid item xs={6} sm={4}>
                                            <Typography variant="caption" color='#d3d3d3ff'>Φύλο</Typography>
                                            <Typography fontSize="25px" color='white' fontWeight={500}>{row.gender}</Typography>
                                        </Grid>
                                        <Grid item xs={6} sm={4}>
                                            <Typography variant="caption" color='#d3d3d3ff'>Ημερομηνία</Typography>
                                            <Typography fontSize="25px" color='white' fontWeight={500}>{row.date}</Typography>
                                        </Grid>
                                        <Grid item xs={12} sm={4}>
                                            <Typography variant="caption" color='#d3d3d3ff'>Microchip</Typography>
                                            <Typography fontSize="25px" color='white' fontWeight={500}>{row.microchip}</Typography>
                                        </Grid>
                                    </Grid>
                                </CardContent>

                                {/* more details button */}
                                <Box sx={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    flexDirection: 'column',
                                    textAlign: 'center',
                                    gap: 1.5,
                                    p: 2, 
                                    bgcolor: '#f8f9fa',
                                    borderLeft: { sm: '1px solid #eee' },
                                    minWidth: 150
                                }}>
                                    <Typography>
                                        Βρήκατε αυτό το κατοικίδιο?
                                    </Typography>
                                    <Button 
                                        variant="contained"
                                        bgcolor='theme.palette.primary.main'
                                        fullWidth={false}
                                        onClick={() => console.log('Details for', row.name)}
                                        sx={{ borderRadius: 20, textTransform: 'none', px: 3 }}
                                    >
                                        Δηλώστε το
                                    </Button>
                                </Box>
                            </Card>
                        ))}
                    </Stack>

                    <Box sx={{ textAlign: 'center', mt: 6 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                            Βρήκες κάποιο κατοικίδιο με κωδικό μικροτσίπ;
                        </Typography>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            sx={{ 
                                color: 'white', 
                                fontSize: '1.1rem', 
                                px: 4, 
                                py: 1 
                            }}
                            onClick={() => navigate('/report_found')}
                        >
                            Καταχώρισέ το
                        </Button>
                    </Box>

                </Container>
            </div>
            {/* --- FILTER DIALOG (TYPE & DATE) --- */}
            <Dialog open={filterDialog.open} onClose={() => setFilterDialog({ ...filterDialog, open: false })}>
                <DialogTitle sx={{ bgcolor: '#4A6F85', color: 'white' }}>
                    {filterDialog.type === 'type_select' ? 'Επιλογή Τύπου' : 
                    filterDialog.type === 'date_range' ? 'Εύρος Ημερομηνίας' : 
                    'Αναζήτηση Τοποθεσίας'}
                </DialogTitle>
                
                <DialogContent sx={{ mt: 2, minWidth: '300px', pt: 2 }}>
                    
                    {/* TYPE DROPDOWN */}
                    {filterDialog.type === 'type_select' && (
                        <FormControl fullWidth sx={{ mt: 1 }}>
                            <InputLabel>Τύπος Κατοικιδίου</InputLabel>
                            <Select
                                value={tempType}
                                label="Τύπος Κατοικιδίου"
                                onChange={(e) => setTempType(e.target.value)}
                            >
                                <MenuItem value=""><em>Όλα</em></MenuItem>
                                {uniqueTypes.map((type) => (
                                    <MenuItem key={type} value={type}>{type}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    )}

                    {/* DATE RANGE */}
                    {filterDialog.type === 'date_range' && (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
                            <TextField
                                label="Από:"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={dateRange.from}
                                onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                                fullWidth
                            />
                            <TextField
                                label="Μέχρι:"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={dateRange.to}
                                onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                                fullWidth
                            />
                        </Box>
                    )}
                    {/* LOCATION PROMPT */}
                    {filterDialog.type === 'location_input' && (
                        <TextField
                            autoFocus
                            margin="dense"
                            label="Τοποθεσία"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={tempLocation}
                            onChange={(e) => setTempLocation(e.target.value)}
                            placeholder="π.χ. Αθήνα"
                            sx={{ mt: 1 }}
                        />
                    )}

                </DialogContent>
                
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setFilterDialog({ ...filterDialog, open: false })}>Ακύρωση</Button>
                    <Button onClick={applyAdvancedFilter} variant="contained" sx={{ bgcolor: '#4A6F85' }}>
                        Εφαρμογή
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default AllLostPets;