import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  // 1. ΒΑΣΙΚΑ ΧΡΩΜΑΤΑ (Η μόνη αυστηρή ρύθμιση)
  palette: {
    primary: {
      main: '#1e2b5d', // Το σκούρο μπλε (Header, Footer, Τίτλοι)
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#3bb54a', // Το πράσινο (Action buttons)
      contrastText: '#ffffff',
    },
    error: {
      main: '#d32f2f', // Κόκκινο για σφάλματα/ακυρώσεις
    },
    background: {
      default: '#f4f6f8', // Το ανοιχτό γκρι φόντο της σελίδας
      paper: '#ffffff',   // Το λευκό των καρτών
    },
    text: {
      primary: '#000000ff', // Οι τίτλοι και τα βασικά κείμενα θα είναι μαύρα
      secondary: '#666666', // Δευτερεύοντα κείμενα γκρι
      third: '#d3d3d3ff'
    },
    other_buttons: {
      main: '#4A6F85',
      secondary: '#3b5a6b'
    }
  },

  // 2. ΤΥΠΟΓΡΑΦΙΑ (Για να έχουν όλοι οι τίτλοι το ίδιο style)
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: {
      fontWeight: 800,
      fontSize: '2.5rem',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    button: {
      textTransform: 'none', // Απλά εμποδίζει τα κεφαλαία γράμματα στα κουμπιά, δεν αλλάζει σχήμα
      fontWeight: 600,
    },
  },
  
  // ΑΦΑΙΡΕΣΑΜΕ ΟΛΑ ΤΑ STYLE OVERRIDES (SHAPES, BORDERS, κλπ)
  // Τώρα το Header θα είναι τετράγωνο και τα κουμπιά όπως τα ορίζει το default Material UI.
});

export default theme;