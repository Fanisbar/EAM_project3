import { useState } from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Button,
  MenuItem,
  TextField,
  Stack,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function OwnerReportsHistory() {
  const [pet, setPet] = useState("rex");

  // προσωρινά δεδομένα (mock)
  const reports = [
    {
      date: "15/03/2023",
      type: "Εύρεσης",
      location: "Ζωγράφου",
    },
    {
      date: "15/03/2023",
      type: "Απώλειας",
      location: "Ζωγράφου",
    },
    {
      date: "10/11/2022",
      type: "Εύρεσης",
      location: "Καισαριανή",
    },
  ];

  return (
    <Box sx={{ maxWidth: 1100 }}>
      {/* TOP */}
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button
          variant="outlined"
          size="small"
          component={RouterLink}
          to="/owner"
        >
          ← Επιστροφή
        </Button>

        <Breadcrumbs sx={{ fontSize: "0.85rem" }}>
          <Link component={RouterLink} to="/" underline="hover">
            Αρχική
          </Link>
          <Typography color="text.secondary">Ιδιοκτήτης</Typography>
          <Typography fontWeight={600}>Ιστορικό Δηλώσεων</Typography>
        </Breadcrumbs>
      </Stack>

      {/* TITLE */}
      <Typography variant="h2" sx={{ mb: 3 }}>
        Ιστορικό Δηλώσεων
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* PET SELECT */}
          <TextField
            select
            label="Επιλογή κατοικιδίου"
            value={pet}
            onChange={(e) => setPet(e.target.value)}
            sx={{ maxWidth: 300 }}
          >
            <MenuItem value="rex">
              Ρεξ (111522029000)
            </MenuItem>
            <MenuItem value="luna">
              Λούνα (9988776655)
            </MenuItem>
          </TextField>

          {/* TABLE */}
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Ημερομηνία</TableCell>
                <TableCell>Τύπος Δήλωσης</TableCell>
                <TableCell>Περιοχή</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>

            <TableBody>
              {reports.map((r, i) => (
                <TableRow key={i}>
                  <TableCell>{r.date}</TableCell>
                  <TableCell>{r.type}</TableCell>
                  <TableCell>{r.location}</TableCell>
                  <TableCell align="right">
                    <Button size="small" variant="outlined">
                      Λεπτομέρειες
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      </Paper>
    </Box>
  );
}
