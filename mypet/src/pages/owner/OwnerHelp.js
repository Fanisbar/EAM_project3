import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Breadcrumbs,
  Link,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  "Πώς προσθέτω νέο κατοικίδιο;",
  "Πώς κλείνω ραντεβού με κτηνίατρο;",
  "Πώς βλέπω το βιβλιάριο υγείας;",
  "Πώς δηλώνω απώλεια ή εύρεση κατοικιδίου;",
];

export default function OwnerHelp() {
  const navigate = useNavigate();

  return (
    <Box sx={{ maxWidth: 900 }}>
      {/* TOP ROW */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Button variant="text" onClick={() => navigate(-1)}>
          ← Επιστροφή
        </Button>

        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Ιδιοκτήτης</Typography>
          <Typography color="text.primary" fontWeight={600}>
            Βοήθεια
          </Typography>
        </Breadcrumbs>
      </Stack>

      <Typography variant="h2" sx={{ mb: 4 }}>
        Βοήθεια
      </Typography>

      {/* FAQ */}
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Συχνές Ερωτήσεις (FAQ)
        </Typography>

        <Stack spacing={1}>
          {faqs.map((q, i) => (
            <Accordion key={i} disableGutters>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={500}>{q}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2">
                  Εδώ θα εμφανίζεται η απάντηση της ερώτησης.
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </Box>

      {/* GUIDES */}
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Οδηγοί (βήμα - βήμα)
        </Typography>

        <Stack component="ul" spacing={1} sx={{ pl: 2 }}>
          <Typography component="li">
            Κατοικίδια – Προσθήκη και διαχείριση
          </Typography>
          <Typography component="li">
            Ραντεβού – Κλείσιμο και παρακολούθηση
          </Typography>
          <Typography component="li">
            Βιβλιάριο υγείας – Προβολή και εκτύπωση
          </Typography>
          <Typography component="li">
            Δηλώσεις – Απώλεια, εύρεση και ιστορικό
          </Typography>
        </Stack>
      </Box>

      {/* CONTACT */}
      <Typography variant="body2">
        Έχετε να αναφέρετε πρόβλημα;{" "}
        <Link component={RouterLink} to="/contact" underline="hover">
          Επικοινωνήστε μαζί μας!
        </Link>
      </Typography>
    </Box>
  );
}
