import React, { useState } from 'react';
import Header from '../../components/Header.js';
import Navigation from '../../components/Navigation.js';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  InputAdornment,
  Link,
  Menu, 
  MenuItem,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SwapVertIcon from '@mui/icons-material/SwapVert';

const rows = [
    { name: 'Ρεξ', microchip: '111520220900', type: 'Σκύλος', date: '11/11/2024', location: 'Ζωγράφου, Αθήνα' },
    { name: 'Μπιάνκα', microchip: '111520220901', type: 'Γάτα', date: '03/06/2024', location: 'Αγ. Σοφία, Πάτρα' },
    { name: 'Μαξ', microchip: '111520220902', type: 'Σκύλος', date: '26/03/2025', location: 'Εξαπλάτανος, Πέλλα' },
    { name: 'Μόκα', microchip: '111520220903', type: 'Κουνέλι', date: '30/10/2025', location: 'Δαύλεια, Λιβαδειά' },
    { name: 'Λούνα', microchip: '111520220904', type: 'Γάτα', date: '14/02/2021', location: 'Κέντρο, Θεσσαλονίκη' },
    { name: 'Άρης', microchip: '111520220905', type: 'Σκύλος', date: '12/01/2024', location: 'Ηράκλειο, Κρήτη' },
    { name: 'Λίλα', microchip: '111520220906', type: 'Χελώνα', date: '22/01/2023', location: 'Καρδίτσα' },
    { name: 'Μάρκος', microchip: '111520220907', type: 'Φίδι', date: '29/08/2022', location: 'Καλαμαριά, Θεσσαλονίκη' },
    { name: 'Μήτσος', microchip: '111520220908', type: 'Ιγκουάνα', date: '14/10/2023', location: 'Κηφισιά, Αθήνα' },
    { name: 'Ντόλυ', microchip: '111520220909', type: 'Άλογο', date: '26/02/2020', location: 'Άγρια Δύση' },
    { name: 'Μπρούνο', microchip: '111520220910', type: 'Σκύλος', date: '19/09/2024', location: 'Αρεόπολη, Λακωνία' },
    { name: 'Ρία', microchip: '111520220911', type: 'Κουνάβι', date: '11/03/2020', location: 'Ιλίσια, Αθήνα' },
    { name: 'Φοίβος', microchip: '111520220912', type: 'Σκύλος', date: '05/01/2025', location: 'Περιστέρι, Αθήνα' },
    { name: 'Μιλού', microchip: '111520220913', type: 'Γάτα', date: '18/12/2024', location: 'Βόλος, Μαγνησία' },
    { name: 'Ρόκυ', microchip: '111520220914', type: 'Σκύλος', date: '22/11/2025', location: 'Γλυφάδα, Αθήνα' },
    { name: 'Πέπε', microchip: '111520220915', type: 'Παπαγάλος', date: '10/09/2024', location: 'Νέα Σμύρνη, Αθήνα' },
    { name: 'Σίμπα', microchip: '111520220916', type: 'Γάτα', date: '14/03/2023', location: 'Χανιά, Κρήτη' },
    { name: 'Ήρα', microchip: '111520220917', type: 'Σκύλος', date: '02/07/2024', location: 'Λάρισα' },
    { name: 'Θανάσης', microchip: '111520220918', type: 'Χάμστερ', date: '28/05/2025', location: 'Ξάνθη' },
    { name: 'Κανέλα', microchip: '111520220919', type: 'Γάτα', date: '09/02/2022', location: 'Ναύπλιο' },
    { name: 'Δίας', microchip: '111520220920', type: 'Σκύλος', date: '17/08/2024', location: 'Καλαμάτα, Μεσσηνία' },
    { name: 'Τίγρης', microchip: '111520220921', type: 'Γάτα', date: '30/01/2025', location: 'Ιωάννινα' },
    { name: 'Μπουμπού', microchip: '111520220922', type: 'Σκύλος', date: '12/04/2023', location: 'Χαλάνδρι, Αθήνα' },
    { name: 'Ζιζή', microchip: '111520220923', type: 'Σκαντζόχοιρος', date: '19/10/2024', location: 'Πήλιο' },
];

const cellStyle = {
    color: 'primary.contrastText',
    border: '1px solid #ffffff',
    textAlign: 'center',
    padding: '8px',
    fontSize: '0.95rem'
};

const headerCellStyle = {
    ...cellStyle,
    fontWeight: 'bold',
    fontSize: '1.1rem',
};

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

    // open/close handlers
    const handleFilterClick = (event) => {
        setFilterAnchorEl(event.currentTarget);
    };
    const handleFilterClose = () => {
        setFilterAnchorEl(null);
    };

    const handleSortClick = (event) => {
        setSortAnchorEl(event.currentTarget);
    };
    const handleSortClose = () => {
        setSortAnchorEl(null);
    };

    const parseDate = (dateStr) => {
        const [day, month, year] = dateStr.split('/');
        return new Date(`${year}-${month}-${day}`).getTime();
    };

    const handleSortOption = (option) => {
        const sortedData = [...tableData].sort((a, b) => {
            switch (option) {
                case 'nameAsc':
                    return a.name.localeCompare(b.name);
                case 'nameDesc':
                    return b.name.localeCompare(a.name);
                case 'dateNewest':
                    return parseDate(b.date) - parseDate(a.date);
                case 'dateOldest':
                    return parseDate(a.date) - parseDate(b.date);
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

        // filtering the initial table's rows
        const filtered = rows.filter((row) => 
            row.name.toLowerCase().includes(query) || 
            row.microchip.includes(query)
        );

        setTableData(filtered);
    };

    const handleResetFilters = () => {
        handleFilterClose();
        setTableData(rows);
        setSearchQuery("");
    };

    return (
        <div className='all_lost_pets'>
            <Header />
            <div style={{ paddingTop: '76px' }}>
                <Navigation
                    backLabel="Επιστροφή στην Αρχική"
                    backPath="/"
                    crumbs={[{ label: "Αρχική", path: "/" }, { label: "Απολεσθέντα κατοικίδια" }]}
                />
                <Container maxWidth="lg" sx={{ mb: 8 }}>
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
                        Απολεσθέντα κατοικίδια
                    </Typography>

                    <Box sx={{ 
                        bgcolor: 'primary.main', 
                        borderRadius: 2, 
                        p: 2, 
                        boxShadow: 3 
                    }}>

                        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                            <TextField
                                placeholder="Αναζήτηση... (όνομα ή κωδικό μικροτσίπ)"
                                variant="outlined"
                                size="small"
                                fullWidth
                                value={searchQuery}
                                onChange={handleSearch}
                                sx={{
                                    flex: 2,
                                    '& .MuiOutlinedInput-root': {
                                        color: 'white',
                                        '& fieldset': { borderColor: 'white' },
                                        '&:hover fieldset': { borderColor: 'white' },
                                        '&.Mui-focused fieldset': { borderColor: 'white' },
                                    },
                                    '& .MuiSvgIcon-root': { color: 'white' }
                                }}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <SearchIcon />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Button
                                variant="contained"
                                startIcon={<FilterListIcon />}
                                onClick={handleFilterClick}
                                sx={{
                                    bgcolor: '#4A6F85',
                                    '&:hover': { bgcolor: '#3b5a6b' },
                                    textTransform: 'none',
                                    px: 3
                                }}
                            >
                                Φίλτρα
                            </Button>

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
                                <MenuItem onClick={handleOpenDateFilter}>Ημερομηνία</MenuItem>
                                <MenuItem onClick={handleLocationFilter}>Τοποθεσία</MenuItem>
                                
                                <Divider sx={{ my: 0.5, bgcolor: 'rgba(255,255,255,0.3)' }} />
                                
                                <MenuItem onClick={() => { setTableData(rows); handleFilterClose(); }} sx={{ fontWeight: 'bold', color: '#ffcccb' }}>
                                    Καθαρισμός Φίλτρων
                                </MenuItem>
                            </Menu>

                            <Button
                                variant="contained"
                                startIcon={<SwapVertIcon />}
                                onClick={handleSortClick}
                                sx={{
                                    bgcolor: '#4A6F85',
                                    '&:hover': { bgcolor: '#3b5a6b' },
                                    textTransform: 'none',
                                    px: 3
                                }}
                            >
                                Ταξινόμηση
                            </Button>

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
                                <MenuItem onClick={() => handleSortOption('dateNewest')}>Ημερομηνία (νεότερα)</MenuItem>
                                <MenuItem onClick={() => handleSortOption('dateOldest')}>Ημερομηνία (παλαιότερα)</MenuItem>
                                <Divider sx={{ my: 0.5 }} />
                                <MenuItem onClick={() => handleSortOption('microchipAsc')}>Κωδικός μικροτσίπ (αύξουσα)</MenuItem>
                                <MenuItem onClick={() => handleSortOption('microchipDesc')}>Κωδικός μικροτσίπ (φθίνουσα)</MenuItem>
                            </Menu>

                        </Box>

                        <TableContainer>
                            <Table sx={{ minWidth: 650, borderCollapse: 'collapse' }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={headerCellStyle}>Όνομα</TableCell>
                                        <TableCell sx={headerCellStyle}>Κωδικός μικροτσίπ</TableCell>
                                        <TableCell sx={headerCellStyle}>Τύπος</TableCell>
                                        <TableCell sx={headerCellStyle}>Ημερομηνία εξαφάνισης</TableCell>
                                        <TableCell sx={headerCellStyle}>Τοποθεσία</TableCell>
                                        <TableCell sx={{...headerCellStyle, border: 'none'}}></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {tableData.map((row, index) => (
                                        <TableRow key={index}>
                                            <TableCell sx={cellStyle}>{row.name}</TableCell>
                                            <TableCell sx={cellStyle}>{row.microchip}</TableCell>
                                            <TableCell sx={cellStyle}>{row.type}</TableCell>
                                            <TableCell sx={cellStyle}>{row.date}</TableCell>
                                            <TableCell sx={cellStyle}>{row.location}</TableCell>
                                            <TableCell sx={{ ...cellStyle }}>
                                                <Link 
                                                    component="button" 
                                                    variant="body2" 
                                                    underline="always"
                                                    sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}
                                                    onClick={() => console.log('Details clicked')}
                                                >
                                                    Λεπτομέρειες
                                                </Link>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>

                        <Box sx={{ textAlign: 'center', mt: 2 }}>
                            <Link 
                                component="button" 
                                sx={{ color: 'white', textDecoration: 'none', fontSize: '1rem', '&:hover': { textDecoration: 'underline' } }}
                            >
                                Δείτε περισσότερα...
                            </Link>
                        </Box>
                    </Box>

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